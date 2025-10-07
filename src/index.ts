import { Cliente } from './models/Cliente';
import { Filme } from './models/Filme';
import { Conta } from './models/Conta';
import { GeneroFilme } from './enums/GeneroFilme';

function main() {
    console.log('=== SISTEMA DE LOCADORA DE FILMES ===\n');

    const filmes: Filme[] = [
        new Filme('Avatar', 2009, GeneroFilme.FICCAO_CIENTIFICA, 15.50),
        new Filme('Vingadores: Ultimato', 2019, GeneroFilme.ACAO, 18.00),
        new Filme('Titanic', 1997, GeneroFilme.ROMANCE, 12.00),
        new Filme('O Rei Leão', 1994, GeneroFilme.ANIMACAO, 10.50),
        new Filme('Jurassic Park', 1993, GeneroFilme.AVENTURA, 14.00),
        new Filme('Matrix', 1999, GeneroFilme.FICCAO_CIENTIFICA, 16.00),
        new Filme('Forrest Gump', 1994, GeneroFilme.DRAMA, 13.50),
        new Filme('Pulp Fiction', 1994, GeneroFilme.CRIME, 17.00),
        new Filme('O Poderoso Chefão', 1972, GeneroFilme.CRIME, 19.00),
        new Filme('Star Wars: Uma Nova Esperança', 1977, GeneroFilme.FICCAO_CIENTIFICA, 15.00)
    ];

    const clientes: Cliente[] = [
        new Cliente('João Marcos', '123.456.789-01', 'Rua das Flores, 123', '(81) 99999-1111'),
        new Cliente('Pedro Ayres', '987.654.321-02', 'Av. Paulista, 456', '(81) 88888-2222'),
        new Cliente('Bianca Guimarães', '456.789.123-03', 'Rua Augusta, 789', '(81) 77777-3333'),
        new Cliente('Gislany Araujo', '321.654.987-04', 'Rua Oscar Freire, 321', '(81) 66666-4444')
    ];

    const contas: Conta[] = [
        new Conta(clientes[0]!, 1001),
        new Conta(clientes[1]!, 1002),
        new Conta(clientes[2]!, 1003),
        new Conta(clientes[3]!, 1004)
    ];

    function obterFilmesAleatorios(quantidade: number): Filme[] {
        const filmesAleatorios: Filme[] = [];
        const indicesUsados: Set<number> = new Set();
        
        while (filmesAleatorios.length < quantidade && indicesUsados.size < filmes.length) {
            const indiceAleatorio = Math.floor(Math.random() * filmes.length);
            if (!indicesUsados.has(indiceAleatorio)) {
                const filme = filmes[indiceAleatorio];
                if (filme) {
                    filmesAleatorios.push(filme);
                    indicesUsados.add(indiceAleatorio);
                }
            }
        }
        
        return filmesAleatorios;
    }

    contas.forEach((conta, indexConta) => {
        const numeroLocacoes = Math.floor(Math.random() * 3) + 4; 
        
        console.log(`Processando locações para ${conta.getCliente().getNome()}...`);
        
        for (let i = 0; i < numeroLocacoes; i++) {
            const numeroFilmes = Math.floor(Math.random() * 5) + 1; 
            const filmesParaLocar = obterFilmesAleatorios(numeroFilmes);
            
            conta.locarFilmes(filmesParaLocar);
            
            console.log(`  Locação ${i + 1}: ${filmesParaLocar.length} filme(s) locado(s)`);
        }
        
        const valorPagamento = Math.random() * conta.getSaldoDevedor() * 0.7; 
        if (valorPagamento > 0) {
            conta.pagarDebito(valorPagamento);
            console.log(`  Pagamento realizado: R$ ${valorPagamento.toFixed(2)}`);
        }
        
        console.log(`  Saldo devedor final: R$ ${conta.getSaldoDevedor().toFixed(2)}\n`);
    });

    console.log('\n' + '='.repeat(80));
    console.log('EXTRATOS DOS CLIENTES');
    console.log('='.repeat(80));

    contas.forEach((conta) => {
        console.log(conta.extratoHistorico());
        console.log('='.repeat(80));
    });

    console.log('\n=== RELATÓRIO RESUMIDO ===');
    let totalArrecadado = 0;
    let totalDevedor = 0;
    let totalLocacoes = 0;

    contas.forEach((conta) => {
        const saldoDevedor = conta.getSaldoDevedor();
        const historicoLocacao = conta.getHistoricoLocacao();
        const totalGasto = historicoLocacao.reduce((total, locacao) => total + locacao.getValorTotalAPagar(), 0);
        
        totalArrecadado += (totalGasto - saldoDevedor);
        totalDevedor += saldoDevedor;
        totalLocacoes += historicoLocacao.length;
        
        console.log(`${conta.getCliente().getNome()}: ${historicoLocacao.length} locações, R$ ${totalGasto.toFixed(2)} em locações, R$ ${saldoDevedor.toFixed(2)} em dívida`);
    });

    console.log(`\nTotal de locações realizadas: ${totalLocacoes}`);
    console.log(`Total arrecadado: R$ ${totalArrecadado.toFixed(2)}`);
    console.log(`Total em dívidas: R$ ${totalDevedor.toFixed(2)}`);
    console.log(`Total geral: R$ ${(totalArrecadado + totalDevedor).toFixed(2)}`);
}

main();