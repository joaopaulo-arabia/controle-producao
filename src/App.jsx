import { useState } from "react";
import Defeito from "./components/Defeito";
import "./App.css";

const defeitosIniciais = [
  {
    id: 1,
    nome: "Risco na superfície",
    quantidade: 0
  },
  {
    id: 2,
    nome: "Dimensão fora do padrão",
    quantidade: 0
  },
  {
    id: 3,
    nome: "Peça trincada",
    quantidade: 0
  }
];

function App() {
  const [defeitos, setDefeitos] = useState(defeitosIniciais);

  function registrarDefeito(id) {
    setDefeitos(
      defeitos.map((defeito) => {
        if (defeito.id === id) {
          return {
            ...defeito,
            quantidade: defeito.quantidade + 1
          };
        }

        return defeito;
      })
    );
  }

  const totalDefeitos = defeitos.reduce(
    (total, defeito) => total + defeito.quantidade,
    0
  );

  return (
    <main className="pagina">
      <section className="painel">
        <header>
          <h1>Controle de Defeitos - Linha de Produção</h1>
          <p>
            Registro de defeitos encontrados durante a inspeção das peças.
          </p>
        </header>

        <div className="resumo">
          <span>Total de peças defeituosas</span>
          <strong>{totalDefeitos}</strong>
        </div>

        <div className="lista">
          {defeitos.map((defeito) => (
            <Defeito
              key={defeito.id}
              defeito={defeito}
              onRegistrar={registrarDefeito}
            />
          ))}
        </div>

        {totalDefeitos === 0 ? (
          <p className="mensagem">
            Nenhum defeito registrado até o momento.
          </p>
        ) : (
          <p className="mensagem sucesso">
            Existem {totalDefeitos} defeito(s) registrado(s).
          </p>
        )}
      </section>
    </main>
  );
}

export default App;
