import { useState, type FormEvent } from "react";
import { CoderMark } from "../components/Layout";
import { OrangeBtn, TextInput, Field } from "../components/Fields";
import { useAuth } from "../lib/auth";

export function Login() {
  const { login, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setLocalError("Preencha e-mail e senha.");
      return;
    }
    setBusy(true);
    setLocalError(null);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "Não foi possível entrar.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="cm-admin grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-gray-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-10 h-64 w-64 rounded-full bg-orange-600/10 blur-3xl"
        />
        <div className="relative">
          <div className="flex items-center gap-3">
            <CoderMark className="h-11 w-11 rounded-2xl" />
            <p className="text-[22px] font-bold tracking-tight">
              coder<span className="text-orange-500">max</span>
            </p>
          </div>
          <h1 className="mt-16 max-w-sm text-[42px] font-extrabold leading-[1.05] tracking-tight">
            Controle total do site, em um só lugar.
          </h1>
          <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-white/55">
            Textos, cores, imagens, serviços e depoimentos. Entre com sua conta para
            gerenciar o conteúdo.
          </p>
        </div>
        <ul className="relative space-y-3 text-[13px] text-white/60">
          {["Acesso exclusivo da equipe", "Edição de conteúdo em tempo real", "Painel exclusivo Codermax"].map(
            (t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                {t}
              </li>
            ),
          )}
        </ul>
      </aside>

      <section className="flex items-center justify-center bg-white px-5 py-12">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <CoderMark />
            <p className="text-[20px] font-bold">
              coder<span className="text-orange-500">max</span>
            </p>
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-500">
            Área restrita
          </p>
          <h2 className="mt-2 text-[28px] font-bold tracking-tight text-gray-900">
            Entrar no painel
          </h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-gray-500">
            Digite seu e-mail e senha para acessar.
          </p>

          {(localError || error) && (
            <p className="mt-5 rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-[12.5px] text-red-700">
              {localError || error}
            </p>
          )}

          <form onSubmit={(e) => void submit(e)} className="mt-7 space-y-3.5">
            <Field label="E-mail">
              <TextInput
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="voce@email.com"
              />
            </Field>
            <Field label="Senha">
              <TextInput
                type="password"
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
              />
            </Field>
            <OrangeBtn type="submit" disabled={busy} className="mt-2 w-full py-3">
              {busy ? "Entrando…" : "Entrar"}
            </OrangeBtn>
          </form>
        </div>
      </section>
    </div>
  );
}
