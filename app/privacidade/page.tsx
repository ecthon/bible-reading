import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Conheça como o Biblo coleta, usa e protege os dados da sua conta e do seu progresso de leitura.",
  alternates: {
    canonical: "/privacidade",
  },
};

export default function PrivacidadePage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-14">
      <Link
        href="/"
        className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
      >
        ← Voltar ao check de leitura
      </Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">
        Política de Privacidade
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Última atualização: 19 de dezembro de 2026
      </p>

      <div className="mt-8 space-y-6 text-[15px] leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold">O que coletamos</h2>
          <p className="mt-2">
            Para você salvar seu progresso de leitura, coletamos apenas o
            necessário para a sua conta funcionar: seu nome, seu e-mail e os
            capítulos que você marca como lidos. Se você entrar com o Google,
            recebemos do Google o seu nome, e-mail e foto de perfil.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">Como usamos</h2>
          <p className="mt-2">
            Esses dados servem somente para identificar a sua conta e
            sincronizar seu progresso entre aparelhos. Não vendemos, não
            alugamos e não compartilhamos seus dados pessoais com terceiros
            para fins de publicidade.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">Onde ficam</h2>
          <p className="mt-2">
            Os dados são armazenados no Supabase, nosso provedor de banco de
            dados e autenticação, com regras de acesso que garantem que cada
            usuário só enxerga o próprio progresso.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">Seus direitos</h2>
          <p className="mt-2">
            Você pode pedir a exclusão da sua conta e de todos os dados
            associados a qualquer momento pelo e-mail de contato abaixo. Ao
            excluir a conta, seu progresso de leitura é apagado junto.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">Contato</h2>
          <p className="mt-2">
            Dúvidas sobre privacidade:{" "}
            <a
              href="mailto:ecthon@gmail.com"
              className="font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              ecthon@gmail.com
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
