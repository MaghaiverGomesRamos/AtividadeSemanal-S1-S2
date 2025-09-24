const args = process.argv.slice(2)

let valor = parseFloat(args[0])
const origem = args[1];
const destino = args[2];
resultado

switch (`${origem}-${destino}`) {
    case 'km-milhas':
        console.log(`Quilometros:${valor} em milhas:`, valor *= 0.621371)
        break
    case 'milhas-km':
        console.log(`Milhas:${valor} em quilometros:`, valor /= 0.621371)
        break
    case 'graus-fh':
        console.log(`Graus celsius:${valor} em fahrenheit:`, (valor * 1.8 + 32))
        break
    case 'fh-graus':
        console.log(`Graus fahrenheit:${valor} em celsius:`, (valor - 32) / 9 * 5)
        break
    default:
        console.log('Unidade de medida não encontrada')
}