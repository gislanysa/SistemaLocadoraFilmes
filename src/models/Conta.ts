import { Cliente } from './Cliente';
import { Filme } from './Filme';
import { Locacao } from './Locacao';

export class Conta {
    private cliente: Cliente;
    private numero: number;
    private saldoDevedor: number;
    private historicoLocacao: Locacao[];

    constructor(cliente: Cliente, numero: number) {
        this.cliente = cliente;
        this.numero = numero;
        this.saldoDevedor = 0;
        this.historicoLocacao = [];
    }

    public getCliente(): Cliente {
        return this.cliente;
    }

    public getNumero(): number {
        return this.numero;
    }

    public getSaldoDevedor(): number {
        return this.saldoDevedor;
    }

    public getHistoricoLocacao(): Locacao[] {
        return this.historicoLocacao;
    }
    
    public locarFilmes(filmes: Filme[]): void {
        const locacao = new Locacao(new Date());
        
        for (const filme of filmes) {
            locacao.addFilme(filme);
        }
        
        this.historicoLocacao.push(locacao);
        this.saldoDevedor += locacao.getValorTotalAPagar();
    }

    public pagarDebito(valor: number): void {
        this.saldoDevedor -= valor;
    }

    public extratoHistorico(): string {
        let extrato = `\n=== EXTRATO DE LOCAÇÕES ===\n`;
        extrato += `Cliente: ${this.cliente.getNome()}\n`;
        extrato += `CPF: ${this.cliente.getCpf()}\n`;
        extrato += `Conta: ${this.numero}\n`;
        extrato += `Saldo Devedor: R$ ${this.saldoDevedor.toFixed(2)}\n\n`;
        extrato += `HISTÓRICO DE LOCAÇÕES:\n`;
        extrato += `${'='.repeat(50)}\n`;

        if (this.historicoLocacao.length === 0) {
            extrato += `Nenhuma locação encontrada.\n`;
        } else {
            this.historicoLocacao.forEach((locacao, index) => {
                extrato += `\nLocação ${index + 1}:\n`;
                extrato += `Data: ${locacao.getData().toLocaleDateString('pt-BR')}\n`;
                extrato += `Filmes locados:\n`;
                
                locacao.getListaFilmes().forEach((filme, filmeIndex) => {
                    extrato += `  ${filmeIndex + 1}. ${filme.getTitulo()} (${filme.getAno()}) - ${filme.getGenero()} - R$ ${filme.getValorLocacao().toFixed(2)}\n`;
                });
                
                extrato += `Valor Total: R$ ${locacao.getValorTotalAPagar().toFixed(2)}\n`;
                extrato += `${'-'.repeat(30)}\n`;
            });
        }

        return extrato;
    }
}