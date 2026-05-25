import { useState } from "react";
const brand = {
  green: { dark: "#1C3028", mid: "#264035" },
  gold: { main: "#B8975A", light: "#D4AF6E" },
  cream: { main: "#F7F2EA", dark: "#EDE6D6" },
  carbon: "#1A1A18",
  gray: { mid: "#5A5750", light: "#8A847C" },
};
// ─── ESCALAS VALIDADAS ────────────────────────────────────────────────────────
const asrsItems = [
  "Com que frequência você comete erros por falta de atenção quando trabalha num projeto chato ou difícil?",
  "Com que frequência você tem dificuldade para manter a atenção em tarefas chatas ou repetitivas?",
  "Com que frequência você tem dificuldade para se concentrar no que as pessoas dizem, mesmo quando falam diretamente com você?",
  "Com que frequência você deixa um projeto pela metade depois que as partes mais difíceis estão concluídas?",
  "Com que frequência você tem dificuldade para fazer um trabalho que exige organização?",
  "Quando precisa fazer algo que exige muita concentração, com que frequência você evita ou adia o início?",
  "Com que frequência você coloca as coisas fora do lugar ou tem dificuldade de encontrá-las em casa ou no trabalho?",
  "Com que frequência você se distrai com atividades ou barulho ao seu redor?",
  "Com que frequência você tem dificuldade de lembrar de compromissos ou obrigações?",
  "Com que frequência você se mexe na cadeira ou fica balançando as mãos/pés quando precisa ficar sentado por muito tempo?",
  "Com que frequência você se sente agitado ou inquieto?",
  "Com que frequência você se sente ativo e agitado, com dificuldade de ficar quieto?",
  "Com que frequência você começa a fazer coisas em momentos inapropriados?",
  "Com que frequência você fala demais em situações sociais?",
  "Nas conversas, com que frequência você termina as frases dos outros antes que eles terminem?",
  "Com que frequência você tem dificuldade para esperar sua vez?",
  "Com que frequência você interrompe os outros quando estão ocupados?",
  "Com que frequência você tende a iniciar muitas coisas ao mesmo tempo?",
];
const asrsScale = ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Muito frequentemente"];
const wursItems = [
  "Agitado, inquieto, sempre ativo",
  "Medroso, ansioso, preocupado",
  "Com dificuldade de aprender",
  "Deprimido, triste, desanimado",
  "Desajeitado, com pouca coordenação motora",
  "Nervoso, irritável",
  "Facilmente distraído, tirado do foco",
  "Facilmente frustrado quando não conseguia ser o primeiro",
  "Irritável",
  "Com dificuldade de terminar as coisas que começava",
  "Com dificuldade de ouvir instruções até o fim",
  "Com dificuldade de se expressar oralmente",
  "Com problemas de coordenação motora",
  "Com dificuldade de seguir instruções",
  "Com dificuldade de concentração e foco",
  "Brigão, conflituoso com colegas",
  "Com dificuldade de manter amizades",
  "Impulsivo",
  "Facilmente entediado",
  "Com dificuldade de permanecer em atividades até o fim",
  "Com comportamento inapropriado para a situação",
  "Com dificuldade de se controlar",
  "Exigindo muita atenção dos outros",
  "Com dificuldade de seguir regras",
  "Com desempenho escolar abaixo do esperado",
];
const wursScale = ["Nada / muito pouco", "Um pouco", "Moderadamente", "Muito", "Demais"];
const gad7Items = [
  "Sentir-se nervoso, ansioso ou no limite",
  "Não conseguir parar ou controlar as preocupações",
  "Preocupar-se muito com diversas coisas",
  "Dificuldade para relaxar",
  "Ficar tão agitado que é difícil permanecer sentado",
  "Tornar-se facilmente irritado ou irritável",
  "Sentir medo como se algo terrível pudesse acontecer",
];
const phq9Items = [
  "Pouco interesse ou prazer em fazer as coisas",
  "Sentir-se para baixo, deprimido ou sem perspectiva",
  "Dificuldade para adormecer, permanecer dormindo ou dormir demais",
  "Sentir-se cansado ou com pouca energia",
  "Falta de apetite ou comer em excesso",
  "Sentir-se mal consigo mesmo, ou achar que é um fracasso",
  "Dificuldade de se concentrar em coisas como ler ou assistir televisão",
  "Mover-se ou falar tão devagar que outros poderiam notar — ou o oposto, estar tão agitado que fica andando de um lado para outro",
  "Pensamentos de que seria melhor estar morto ou de se machucar de alguma forma",
];
const freqScale = ["Nenhuma vez", "Vários dias", "Mais da metade dos dias", "Quase todos os dias"];
// ─── STEPS ───────────────────────────────────────────────────────────────────
const steps = [
  { id: "perfil",          label: "Perfil",      title: "Antes de começar",           subtitle: "Algumas informações para contextualizarmos melhor a sua história." },
  { id: "dores",           label: "Dores",       title: "O que você carrega",          subtitle: "Selecione tudo que ressoa com a sua experiência — não precisa ser todo dia." },
  { id: "impacto",         label: "Impacto",     title: "Como isso afeta sua vida",    subtitle: "Avalie o impacto dos sintomas em cada área. Seja honesto." },
  { id: "desejos",         label: "Desejos",     title: "O que você quer mudar",       subtitle: "O que te trouxe até aqui? O que você está buscando de verdade?" },
  { id: "asrs",            label: "ASRS",        title: "Escala ASRS-v1.1",            subtitle: "Nas últimas 6 meses, com que frequência você foi incomodado pelo seguinte?" },
  { id: "wurs",            label: "WURS",        title: "Escala WURS-25",              subtitle: "Como você era na infância, até os 12 anos de idade." },
  { id: "gad7",            label: "GAD-7",       title: "Escala GAD-7",                subtitle: "Nas últimas 2 semanas, com que frequência você foi incomodado por:" },
  { id: "phq9",            label: "PHQ-9",       title: "Escala PHQ-9",                subtitle: "Nas últimas 2 semanas, com que frequência você foi incomodado por:" },
  { id: "comprometimento", label: "Conclusão",   title: "Seu momento agora",           subtitle: "Entender onde você está emocionalmente nos ajuda a caminhar juntos." },
];
const doresOptions = [
  "Começo muitas coisas e raramente termino",
  "Procrastino mesmo quando as consequências são sérias",
  "Tenho dificuldade de manter foco em tarefas longas ou repetitivas",
  "Me sinto sobrecarregado com tarefas do dia a dia",
  "Esqueço compromissos, prazos ou objetos com frequência",
  "Minha casa ou trabalho vivem desorganizados, mesmo quando tento organizar",
  "Tenho dificuldade de regular emoções — fico frustrado, impaciente ou ansioso com facilidade",
  "Me sinto sempre atrasado em relação à vida que esperava ter",
  "Tenho sono irregular ou dificuldade de desligar à noite",
  "Começo o dia com boas intenções e termino sem ter feito quase nada",
  "Tenho dificuldade de ouvir até o fim ou de esperar a minha vez",
  "Sinto que me esforcei muito mais do que as pessoas ao meu redor para chegar onde estou",
  "Me sinto inteligente, mas incapaz de usar esse potencial de forma consistente",
  "Tenho histórico de ansiedade, depressão ou outros diagnósticos que nunca explicaram tudo",
];
const impactoAreas = [
  { id: "trabalho",        label: "Trabalho ou carreira" },
  { id: "relacionamentos", label: "Relacionamentos íntimos" },
  { id: "financas",        label: "Finanças pessoais" },
  { id: "saude",           label: "Saúde e autocuidado" },
  { id: "autoestima",      label: "Autoestima e autoimagem" },
  { id: "familia",         label: "Vida familiar e doméstica" },
];
const desejoOptions = [
  "Entender finalmente o que está acontecendo comigo",
  "Ter um diagnóstico claro, com embasamento real",
  "Encontrar um tratamento que funcione de verdade",
  "Parar de me culpar e entender que há uma razão",
  "Conseguir trabalhar e produzir sem tanto esforço",
  "Melhorar meus relacionamentos",
  "Recuperar a confiança em mim mesmo",
  "Ter mais controle sobre minha rotina e emoções",
  "Conseguir usar meu potencial de forma consistente",
];
// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function AutoDiagnostico() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    idade: "", ocupacao: "", tempoSintomas: "", jaAvaliado: "",
    dores: [], impacto: {}, desejos: [], desejoAberto: "",
    asrs: {}, wurs: {}, gad7: {}, phq9: {},
    prontidao: "", barreira: "", motivacao: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const toggle = (field, value) =>
    setAnswers(p => ({
      ...p,
      [field]: p[field].includes(value) ? p[field].filter(x => x !== value) : [...p[field], value],
    }));
  const setScale = (field, idx, val) =>
    setAnswers(p => ({ ...p, [field]: { ...p[field], [idx]: val } }));
  const setImpacto = (area, val) =>
    setAnswers(p => ({ ...p, impacto: { ...p.impacto, [area]: val } }));
  const progress = ((step + 1) / steps.length) * 100;
  const current = steps[step];
  if (submitted) {
    return (
      <div style={s.wrapper}>
        <div style={s.successCard}>
          <div style={s.successIcon}>✦</div>
          <h2 style={s.successTitle}>Recebemos suas respostas</h2>
          <p style={s.successText}>
            Dr. Hércules Makio irá analisar seu perfil e os resultados das escalas com cuidado antes do primeiro encontro. Esse é o primeiro passo para você finalmente ter clareza.
          </p>
          <p style={s.successSub}>Em breve entraremos em contato pelo WhatsApp para agendar sua consulta online.</p>
        </div>
      </div>
    );
  }
  return (
    <div style={s.wrapper}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.logo}>Dr. Hércules Makio</div>
        <div style={s.specialty}>Psiquiatria · TDAH Adulto · Online</div>
      </div>
      {/* Progress */}
      <div style={s.progressWrapper}>
        <div style={s.progressBar}>
          <div style={{ ...s.progressFill, width: `${progress}%` }} />
        </div>
        <div style={s.progressSteps}>
          {steps.map((st, i) => (
            <span key={st.id} style={{ ...s.progressStep, color: i <= step ? brand.gold.main : brand.gray.light, fontWeight: i === step ? "600" : "400" }}>
              {st.label}
            </span>
          ))}
        </div>
      </div>
      {/* Card */}
      <div style={s.card}>
        <div style={s.stepMeta}>etapa {step + 1} de {steps.length}</div>
        <h1 style={s.cardTitle}>{current.title}</h1>
        <p style={s.cardSubtitle}>{current.subtitle}</p>
        <div style={s.divider} />
        {/* PERFIL */}
        {step === 0 && (
          <div style={s.fields}>
            <Field label="Qual é a sua faixa etária?">
              <Sel value={answers.idade} onChange={v => setAnswers({ ...answers, idade: v })}
                options={["25–30 anos", "31–37 anos", "38–44 anos", "45–50 anos", "Acima de 50"]} />
            </Field>
            <Field label="Qual é a sua ocupação atual?">
              <Sel value={answers.ocupacao} onChange={v => setAnswers({ ...answers, ocupacao: v })}
                options={["Empresário / empreendedor", "Executivo / gestor", "Profissional liberal", "Servidor público", "Profissional da saúde ou educação", "Outra"]} />
            </Field>
            <Field label="Há quanto tempo você nota esses sintomas?">
              <Sel value={answers.tempoSintomas} onChange={v => setAnswers({ ...answers, tempoSintomas: v })}
                options={["Menos de 1 ano", "1 a 3 anos", "3 a 10 anos", "A vida toda, mas só percebi recentemente", "Desde a infância"]} />
            </Field>
            <Field label="Você já buscou avaliação para TDAH antes?">
              <Sel value={answers.jaAvaliado} onChange={v => setAnswers({ ...answers, jaAvaliado: v })}
                options={["Não, esta é a primeira vez", "Já consultei, mas sem diagnóstico conclusivo", "Tive diagnóstico, mas quero uma segunda opinião", "Já tenho diagnóstico e busco acompanhamento"]} />
            </Field>
          </div>
        )}
        {/* DORES */}
        {step === 1 && (
          <div>
            <p style={s.hint}>Selecionado: <strong style={{ color: brand.gold.main }}>{answers.dores.length}</strong> {answers.dores.length === 1 ? "item" : "itens"}</p>
            <div style={s.checkGrid}>
              {doresOptions.map(d => (
                <CheckBtn key={d} label={d} active={answers.dores.includes(d)} onClick={() => toggle("dores", d)} />
              ))}
            </div>
          </div>
        )}
        {/* IMPACTO */}
        {step === 2 && (
          <div style={s.fields}>
            {impactoAreas.map(a => (
              <Field key={a.id} label={a.label}>
                <ScaleRow items={[1,2,3,4,5]} labels={["Pouco impacto","","","","Impacto severo"]}
                  value={answers.impacto[a.id]} onChange={v => setImpacto(a.id, v)} />
              </Field>
            ))}
          </div>
        )}
        {/* DESEJOS */}
        {step === 3 && (
          <div>
            <p style={s.hint}>Selecione tudo que faz sentido para você.</p>
            <div style={s.checkGrid}>
              {desejoOptions.map(d => (
                <CheckBtn key={d} label={d} active={answers.desejos.includes(d)} onClick={() => toggle("desejos", d)} />
              ))}
            </div>
            <Field label="Algo que não está na lista?" style={{ marginTop: 20 }}>
              <textarea value={answers.desejoAberto}
                onChange={e => setAnswers({ ...answers, desejoAberto: e.target.value })}
                placeholder="Escreva aqui..." style={s.textarea} rows={3} />
            </Field>
          </div>
        )}
        {/* ASRS */}
        {step === 4 && (
          <div>
            <div style={s.scaleBadge}>Escala validada pela OMS · 18 questões</div>
            <div style={s.fields}>
              {asrsItems.map((item, i) => (
                <Field key={i} label={`${i + 1}. ${item}`}>
                  <RadioRow options={asrsScale} value={answers.asrs[i]} onChange={v => setScale("asrs", i, v)} />
                </Field>
              ))}
            </div>
          </div>
        )}
        {/* WURS */}
        {step === 5 && (
          <div>
            <div style={s.scaleBadge}>Avaliação retrospectiva da infância · 25 itens</div>
            <p style={s.scaleNote}>Pense em como você era até os 12 anos de idade.</p>
            <div style={s.fields}>
              {wursItems.map((item, i) => (
                <Field key={i} label={`${i + 1}. ${item}`}>
                  <RadioRow options={wursScale} value={answers.wurs[i]} onChange={v => setScale("wurs", i, v)} />
                </Field>
              ))}
            </div>
          </div>
        )}
        {/* GAD-7 */}
        {step === 6 && (
          <div>
            <div style={s.scaleBadge}>Rastreio de ansiedade · 7 questões</div>
            <div style={s.fields}>
              {gad7Items.map((item, i) => (
                <Field key={i} label={`${i + 1}. ${item}`}>
                  <RadioRow options={freqScale} value={answers.gad7[i]} onChange={v => setScale("gad7", i, v)} />
                </Field>
              ))}
            </div>
          </div>
        )}
        {/* PHQ-9 */}
        {step === 7 && (
          <div>
            <div style={s.scaleBadge}>Rastreio de depressão · 9 questões</div>
            <div style={s.fields}>
              {phq9Items.map((item, i) => (
                <Field key={i} label={`${i + 1}. ${item}`}
                  note={i === 8 ? "Se esta questão foi marcada com qualquer resposta diferente de 'Nenhuma vez', o Dr. Makio entrará em contato antes da consulta." : null}>
                  <RadioRow options={freqScale} value={answers.phq9[i]} onChange={v => setScale("phq9", i, v)} />
                </Field>
              ))}
            </div>
          </div>
        )}
        {/* COMPROMETIMENTO */}
        {step === 8 && (
          <div style={s.fields}>
            <Field label="Como você descreveria seu momento agora em relação a buscar ajuda?">
              <Sel value={answers.prontidao} onChange={v => setAnswers({ ...answers, prontidao: v })}
                options={["Estou pronto e decidido", "Quero muito, mas ainda tenho dúvidas", "Estou explorando as opções", "Alguém me indicou e estou conhecendo"]} />
            </Field>
            <Field label="Existe alguma barreira real que poderia te impedir de avançar nesse processo?">
              <textarea value={answers.barreira}
                onChange={e => setAnswers({ ...answers, barreira: e.target.value })}
                placeholder="Tempo, valor, medo do diagnóstico, resistência da família..." style={s.textarea} rows={3} />
            </Field>
            <Field label="O que te motivou a preencher este formulário hoje? Por que agora?">
              <textarea value={answers.motivacao}
                onChange={e => setAnswers({ ...answers, motivacao: e.target.value })}
                placeholder="Pode ser um evento, uma conversa, um conteúdo que viu..." style={s.textarea} rows={3} />
            </Field>
          </div>
        )}
        {/* NAV */}
        <div style={s.nav}>
          {step > 0 && <button onClick={() => setStep(step - 1)} style={s.btnBack}>Voltar</button>}
          {step < steps.length - 1
            ? <button onClick={() => setStep(step + 1)} style={s.btnNext}>Continuar →</button>
            : <button onClick={() => setSubmitted(true)} style={s.btnSubmit}>Enviar respostas</button>
          }
        </div>
      </div>
      <p style={s.footer}>
        Suas respostas são confidenciais e utilizadas exclusivamente pelo Dr. Hércules Makio para preparar sua avaliação. Consultas realizadas 100% online.
      </p>
    </div>
  );
}
// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────
function Field({ label, children, style, note }) {
  return (
    <div style={{ marginBottom: 28, ...style }}>
      <label style={s.fieldLabel}>{label}</label>
      {note && <p style={s.fieldNote}>{note}</p>}
      {children}
    </div>
  );
}
function Sel({ value, onChange, options }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} style={s.select}>
      <option value="">Selecione...</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
function CheckBtn({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{ ...s.checkItem, ...(active ? s.checkItemActive : {}) }}>
      <span style={{ ...s.checkBox, color: active ? brand.gold.main : brand.gray.light }}>{active ? "✦" : "○"}</span>
      <span style={s.checkLabel}>{label}</span>
    </button>
  );
}
function RadioRow({ options, value, onChange }) {
  return (
    <div style={s.radioGroup}>
      {options.map(opt => (
        <button key={opt} onClick={() => onChange(opt)}
          style={{ ...s.radioBtn, ...(value === opt ? s.radioBtnActive : {}) }}>
          {opt}
        </button>
      ))}
    </div>
  );
}
function ScaleRow({ items, labels, value, onChange }) {
  return (
    <div>
      <div style={s.scaleRow}>
        {items.map(n => (
          <button key={n} onClick={() => onChange(n)}
            style={{ ...s.scaleBtn, ...(value === n ? s.scaleBtnActive : {}) }}>
            {n}
          </button>
        ))}
      </div>
      <div style={s.scaleLabels}>
        <span>{labels[0]}</span>
        <span>{labels[4]}</span>
      </div>
    </div>
  );
}
// ─── STYLES ──────────────────────────────────────────────────────────────────
const s = {
  wrapper: { minHeight: "100vh", background: `linear-gradient(160deg, ${brand.green.dark} 0%, ${brand.green.mid} 100%)`, display: "flex", flexDirection: "column", alignItems: "center", padding: "32px 16px 60px", fontFamily: "'DM Sans', sans-serif" },
  header: { textAlign: "center", marginBottom: 28 },
  logo: { fontFamily: "'Lora', serif", fontSize: 22, color: brand.gold.light, letterSpacing: "0.02em" },
  specialty: { fontSize: 11, color: brand.gray.light, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 4 },
  progressWrapper: { width: "100%", maxWidth: 660, marginBottom: 28 },
  progressBar: { height: 2, background: "rgba(255,255,255,0.12)", borderRadius: 2, overflow: "hidden", marginBottom: 12 },
  progressFill: { height: "100%", background: `linear-gradient(90deg, ${brand.gold.main}, ${brand.gold.light})`, transition: "width 0.4s ease", borderRadius: 2 },
  progressSteps: { display: "flex", justifyContent: "space-between", gap: 2, flexWrap: "nowrap" },
  progressStep: { fontSize: 10, letterSpacing: "0.05em", textTransform: "uppercase", transition: "color 0.3s" },
  card: { background: brand.cream.main, borderRadius: 16, padding: "40px 36px", width: "100%", maxWidth: 660, boxShadow: "0 24px 80px rgba(0,0,0,0.35)" },
  stepMeta: { fontSize: 11, color: brand.gray.light, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 },
  cardTitle: { fontFamily: "'Lora', serif", fontSize: 26, color: brand.green.dark, margin: "0 0 8px", fontWeight: 600, lineHeight: 1.2 },
  cardSubtitle: { fontSize: 14, color: brand.gray.mid, margin: 0, lineHeight: 1.6 },
  divider: { height: 1, background: brand.cream.dark, margin: "24px 0" },
  scaleBadge: { display: "inline-block", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: brand.gold.main, border: `1px solid ${brand.gold.main}`, borderRadius: 20, padding: "4px 12px", marginBottom: 20 },
  scaleNote: { fontSize: 13, color: brand.gray.mid, marginBottom: 24, fontStyle: "italic" },
  fields: { display: "flex", flexDirection: "column" },
  fieldLabel: { display: "block", fontSize: 14, fontWeight: 500, color: brand.green.dark, marginBottom: 10, lineHeight: 1.5 },
  fieldNote: { fontSize: 12, color: brand.gold.main, marginBottom: 10, lineHeight: 1.5, fontStyle: "italic" },
  hint: { fontSize: 13, color: brand.gray.mid, marginBottom: 16 },
  select: { width: "100%", padding: "12px 14px", borderRadius: 8, border: `1.5px solid ${brand.cream.dark}`, background: "#fff", fontSize: 14, color: brand.carbon, outline: "none", cursor: "pointer", appearance: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%235A5750' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center" },
  textarea: { width: "100%", padding: "12px 14px", borderRadius: 8, border: `1.5px solid ${brand.cream.dark}`, background: "#fff", fontSize: 14, color: brand.carbon, outline: "none", resize: "vertical", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6, boxSizing: "border-box" },
  checkGrid: { display: "flex", flexDirection: "column", gap: 8 },
  checkItem: { display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 14px", borderRadius: 8, border: `1.5px solid ${brand.cream.dark}`, background: "#fff", cursor: "pointer", textAlign: "left", transition: "all 0.18s ease" },
  checkItemActive: { border: `1.5px solid ${brand.gold.main}`, background: "#fffdf7" },
  checkBox: { fontSize: 16, flexShrink: 0, marginTop: 1 },
  checkLabel: { fontSize: 14, color: brand.carbon, lineHeight: 1.5 },
  radioGroup: { display: "flex", flexWrap: "wrap", gap: 8 },
  radioBtn: { padding: "8px 14px", borderRadius: 20, border: `1.5px solid ${brand.cream.dark}`, background: "#fff", fontSize: 13, color: brand.gray.mid, cursor: "pointer", transition: "all 0.18s ease", whiteSpace: "nowrap" },
  radioBtnActive: { background: brand.green.dark, color: brand.gold.light, border: `1.5px solid ${brand.green.dark}` },
  scaleRow: { display: "flex", gap: 8 },
  scaleBtn: { flex: 1, padding: "10px 0", borderRadius: 8, border: `1.5px solid ${brand.cream.dark}`, background: "#fff", fontSize: 15, fontWeight: 500, color: brand.gray.mid, cursor: "pointer", transition: "all 0.18s ease" },
  scaleBtnActive: { background: brand.green.dark, color: brand.gold.light, border: `1.5px solid ${brand.green.dark}` },
  scaleLabels: { display: "flex", justifyContent: "space-between", fontSize: 11, color: brand.gray.light, marginTop: 6 },
  nav: { display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 36 },
  btnBack: { padding: "12px 24px", borderRadius: 8, border: `1.5px solid ${brand.cream.dark}`, background: "transparent", color: brand.gray.mid, fontSize: 14, cursor: "pointer" },
  btnNext: { padding: "12px 28px", borderRadius: 8, border: "none", background: brand.green.dark, color: brand.gold.light, fontSize: 14, fontWeight: 600, cursor: "pointer", letterSpacing: "0.02em" },
  btnSubmit: { padding: "12px 28px", borderRadius: 8, border: "none", background: `linear-gradient(135deg, ${brand.gold.main}, ${brand.gold.light})`, color: brand.green.dark, fontSize: 14, fontWeight: 700, cursor: "pointer", letterSpacing: "0.02em" },
  footer: { marginTop: 24, fontSize: 12, color: "rgba(255,255,255,0.3)", textAlign: "center", maxWidth: 500, lineHeight: 1.6 },
  successCard: { background: brand.cream.main, borderRadius: 16, padding: "60px 40px", maxWidth: 500, textAlign: "center", boxShadow: "0 24px 80px rgba(0,0,0,0.35)" },
  successIcon: { fontSize: 32, color: brand.gold.main, marginBottom: 20 },
  successTitle: { fontFamily: "'Lora', serif", fontSize: 26, color: brand.green.dark, margin: "0 0 16px" },
  successText: { fontSize: 15, color: brand.gray.mid, lineHeight: 1.7, marginBottom: 16 },
  successSub: { fontSize: 13, color: brand.gray.light },
};