// Check contracts · regla crítica 3 de AGENTS.md: cada componente, con su contrato.
//
// Para cada componente de src/components:
//   - tiene contracts/<nombre>.json, y cada contrato tiene su componente;
//   - el contrato cumple contracts/contract.schema.json: tiene los campos obligatorios, ninguno
//     que el esquema no tenga y solo los valores que acepta (general o specific en usage…);
//   - cada prop no heredado del contrato está en el código, y cada prop propio del código está
//     en el contrato, con el mismo valor por defecto;
//   - cada token del contrato existe en tokens/tokens.json;
//   - se exporta, con su tipo de props, en src/components/index.ts;
//   - tiene su prueba de lógica, src/components/<Nombre>.test.tsx.

import Ajv2020 from 'ajv/dist/2020.js'
import {
  codeDefaults,
  codeProps,
  componentFiles,
  componentName,
  createResult,
  exists,
  loadContracts,
  loadTokens,
  readJson,
  readText,
} from './lib.mjs'

/** Explica en español un fallo del esquema. */
function explain(error) {
  const where = error.instancePath ? error.instancePath.slice(1).replaceAll('/', '.') : 'el contrato'
  const { params } = error
  switch (error.keyword) {
    case 'required':
      return `${where}: falta el campo obligatorio ${params.missingProperty}.`
    case 'additionalProperties':
      return `${where}: el campo ${params.additionalProperty} no está en el esquema.`
    case 'enum':
      return `${where}: solo acepta ${params.allowedValues.map((value) => JSON.stringify(value)).join(' o ')}.`
    case 'const':
      return `${where}: tiene que ser ${JSON.stringify(params.allowedValue)}.`
    case 'type':
      return `${where}: tiene que ser de tipo ${params.type}.`
    case 'pattern':
      return `${where}: no tiene la forma que pide el esquema (${params.pattern}).`
    case 'minItems':
      return `${where}: necesita al menos ${params.limit} elemento(s).`
    case 'minLength':
      return `${where}: no puede estar vacío.`
    case 'uniqueItems':
      return `${where}: tiene elementos repetidos.`
    case 'minimum':
      return `${where}: tiene que ser ${params.limit} o más.`
    case 'not':
      return `${where}: tiene un campo que el esquema no deja poner aquí (por ejemplo, where con scope general).`
    default:
      return `${where}: ${error.message}.`
  }
}

/** Valor por defecto del contrato frente al del código: 'primary' y primary, false y false… */
const sameDefault = (contractDefault, code) => {
  if (contractDefault === null) return code === undefined
  if (code === undefined) return false
  return String(contractDefault).replace(/^'(.*)'$/, '$1') === String(code)
}

export function run() {
  const result = createResult('contracts', 'Cada componente, con su contrato')
  const ajv = new Ajv2020({ allErrors: true, strict: false })
  const validate = ajv.compile(readJson('contracts/contract.schema.json'))
  const { byId } = loadTokens()
  const index = exists('src/components/index.ts') ? readText('src/components/index.ts') : ''
  const components = new Set(componentFiles().map(componentName))

  for (const { file, contract, error } of loadContracts()) {
    if (error) {
      result.fail(null, file, null, `no es un JSON válido: ${error}`)
      continue
    }
    if (!components.has(contract.name)) {
      result.fail(null, file, null, `es el contrato de ${contract.name ?? '¿?'}, pero ese componente no está en src/components.`)
    }
  }

  for (const file of componentFiles()) {
    const name = componentName(file)
    const contractFile = `contracts/${name.toLowerCase()}.json`
    const entry = loadContracts().find((item) => item.file === contractFile)
    if (!entry) {
      result.fail(name, file, null, `no tiene contrato: falta ${contractFile}. Un contrato nuevo lo aprueba una persona.`)
    } else if (entry.contract) {
      const { contract } = entry
      if (!validate(contract)) {
        // Las reglas if/then del esquema repiten el fallo de la regla que encaja: se quitan.
        for (const schemaError of validate.errors.filter((item) => item.keyword !== 'if')) {
          result.fail(name, contractFile, null, explain(schemaError))
        }
      }
      if (contract.name !== name) result.fail(name, contractFile, null, `name dice ${contract.name}, pero el componente es ${name}.`)
      if (contract.file !== file) result.fail(name, contractFile, null, `file dice ${contract.file}, pero el componente está en ${file}.`)

      // Props: las del contrato están en el código, y las propias del código están en el contrato.
      const props = codeProps(name)
      const defaults = codeDefaults(name)
      if (!props) {
        result.fail(name, file, null, `no exporta el tipo ${name}Props, así que no se pueden comparar sus props con el contrato.`)
      } else {
        const contractProps = new Map((contract.props ?? []).map((prop) => [prop.name, prop]))
        for (const prop of contract.props ?? []) {
          const code = props.get(prop.name)
          if (!prop.inherited && (!code || code.never)) {
            result.fail(name, contractFile, null, `el prop ${prop.name} está en el contrato, pero no en ${name}Props.`)
            continue
          }
          if (code && !code.never && !sameDefault(prop.default, defaults.get(prop.name))) {
            const value = defaults.has(prop.name) ? JSON.stringify(defaults.get(prop.name)) : 'ninguno'
            result.fail(name, file, code.own ? code.line : null, `el prop ${prop.name} tiene por defecto ${value} en el código y ${JSON.stringify(prop.default)} en el contrato.`)
          }
        }
        for (const code of props.values()) {
          if (code.own && !code.never && !contractProps.has(code.name)) {
            result.fail(name, file, code.line, `el prop ${code.name} está en ${name}Props, pero no en el contrato.`)
          }
        }
      }

      // Tokens: los del contrato y los de sus estados existen.
      const stateTokens = [...(contract.states?.intrinsic ?? []), ...(contract.states?.authored ?? [])].flatMap((state) => state.tokens ?? [])
      for (const token of new Set([...(contract.tokens ?? []), ...stateTokens])) {
        if (!byId.has(token)) result.fail(name, contractFile, null, `el token ${token} no existe en tokens/tokens.json.`)
      }
    }

    // Export en src/components/index.ts, con su tipo de props.
    const exported = new RegExp(`export\\s*\\{[^}]*\\b${name}\\b[^}]*\\btype ${name}Props\\b[^}]*\\}\\s*from\\s*'\\./${name}'`).test(index)
    if (!exported) result.fail(name, 'src/components/index.ts', null, `falta export { ${name}, type ${name}Props } from './${name}'.`)

    // Prueba de lógica.
    if (!exists(`src/components/${name}.test.tsx`)) result.fail(name, file, null, `no tiene prueba de lógica: falta src/components/${name}.test.tsx.`)
  }
  return result
}
