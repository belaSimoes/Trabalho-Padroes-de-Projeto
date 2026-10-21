export interface Cobranca {
  cobrar(valor: number): void;
}

export interface Comprovante {
  emitir(valor: number): void;
}

export interface FabricaEstadia {
  criarCobranca(): Cobranca;
  criarComprovante(): Comprovante;
}

class CobrancaEmpresa implements Cobranca {
  cobrar(valor: number): void {
    console.log("Cobrança de R$ " + valor + " faturada para a empresa");
  }
}

class NotaFiscalEmpresa implements Comprovante {
  emitir(valor: number): void {
    console.log("Nota fiscal de R$ " + valor + " no CNPJ da empresa");
  }
}

class CobrancaHospede implements Cobranca {
  cobrar(valor: number): void {
    console.log("Cobrança de R$ " + valor + " no cartão do hóspede");
  }
}

class ReciboHospede implements Comprovante {
  emitir(valor: number): void {
    console.log("Recibo de R$ " + valor + " no CPF do hóspede");
  }
}

export class FabricaEstadiaEmpresa implements FabricaEstadia {
  criarCobranca(): Cobranca {
    return new CobrancaEmpresa();
  }

  criarComprovante(): Comprovante {
    return new NotaFiscalEmpresa();
  }
}

export class FabricaEstadiaParticular implements FabricaEstadia {
  criarCobranca(): Cobranca {
    return new CobrancaHospede();
  }

  criarComprovante(): Comprovante {
    return new ReciboHospede();
  }
}