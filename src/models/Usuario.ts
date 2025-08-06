export class Usuario {
    #nome: string;
    #email: string;
    #senha: string;

    constructor(nome: string, email: string) {
        this.#nome = nome;
        this.#email = email;
        this.#senha = "123";
    }

    autenticar(senha: string): boolean {
        return this.#senha === senha;
    }

    getNome(): string {
        return this.#nome;
    }

    getEmail(): string {
        return this.#email;
    }
}