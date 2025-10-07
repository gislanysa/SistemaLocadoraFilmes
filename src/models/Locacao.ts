import { Filme } from './Filme';

export class Locacao {
    private data: Date;
    private valorTotalAPagar: number;
    private listaFilmes: Filme[];

    constructor(data: Date) {
        this.data = data;
        this.valorTotalAPagar = 0;
        this.listaFilmes = [];
    }

    public getData(): Date {
        return this.data;
    }

    public getValorTotalAPagar(): number {
        return this.valorTotalAPagar;
    }

    public getListaFilmes(): Filme[] {
        return this.listaFilmes;
    }

    public addFilme(filme: Filme): void {
        this.listaFilmes.push(filme);
        this.valorTotalAPagar += filme.getValorLocacao();
    }
}