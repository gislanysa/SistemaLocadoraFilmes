export enum GeneroFilme {
    ACAO = 'Ação',
    AVENTURA = 'Aventura',
    ANIMACAO = 'Animação',
    COMEDIA = 'Comédia',
    CRIME = 'Crime',
    DOCUMENTARIO = 'Documentário',
    DRAMA = 'Drama',
    FANTASIA = 'Fantasia',
    FICCAO_CIENTIFICA = 'Ficção Científica',
    GUERRA = 'Guerra',
    HORROR = 'Horror',
    MUSICAL = 'Musical',
    MISTERIO = 'Mistério',
    ROMANCE = 'Romance',
    SUSPENSE = 'Suspense',
    THRILLER = 'Thriller',
    WESTERN = 'Western'
}

export class GeneroUtil {
    static obterTodosGeneros(): string[] {
        return Object.values(GeneroFilme);
    }
    static validarGenero(genero: string): boolean {
        return Object.values(GeneroFilme).includes(genero as GeneroFilme);
    }
    static obterGeneroAleatorio(): GeneroFilme {
        const generos = Object.values(GeneroFilme);
        const indiceAleatorio = Math.floor(Math.random() * generos.length);
        return generos[indiceAleatorio]!;
    }
}