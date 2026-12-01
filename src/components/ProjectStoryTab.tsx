"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Compass,
  ExternalLink,
  Info,
  Languages,
  Lightbulb,
  Linkedin,
  Sparkles,
  User,
  Wrench,
} from "lucide-react";
import type { TabId } from "@/types/novachat";

interface ProjectStoryTabProps {
  linkedinUrl: string;
  onNavigateTab: (tab: TabId) => void;
}

type StoryLocale = "en" | "es" | "ca";

export function ProjectStoryTab({
  linkedinUrl,
  onNavigateTab,
}: ProjectStoryTabProps) {
  const [lang, setLang] = useState<StoryLocale>("en");

  const repoReadmeUrl =
    "https://github.com/EduardTranslates/novachat-es-ca-lqa#readme";

  const skills = [
    "Bilingual LQA (ES/CA)",
    "MQM Framework",
    "AI Rubric & Eval Design",
    "LLM-as-a-Judge Calibration",
    "Python Automation",
    "Promptfoo",
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-navy-800 via-navy-850 to-emerald-950/20 p-6 md:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-200">
            <BookOpen className="h-3.5 w-3.5" />
            {lang === "en"
              ? "Project Story · 2-Minute Read"
              : lang === "es"
              ? "Historia del proyecto · Lectura en 2 minutos"
              : "Història del projecte · Lectura en 2 minuts"}
          </div>

          {/* Language Selector */}
          <div
            className="inline-flex items-center gap-1 rounded-xl border border-navy-700 bg-navy-900/90 p-1"
            role="group"
            aria-label="Project story language"
          >
            <Languages className="h-3.5 w-3.5 text-slate-400 ml-2 mr-1" />
            {(
              [
                { id: "en", label: "EN" },
                { id: "es", label: "ES" },
                { id: "ca", label: "CA" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  lang === opt.id
                    ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight">
          {lang === "en"
            ? "100% free of technobabble or ITmidating charts."
            : lang === "es"
            ? "100 % libre de paja técnica y dIAgramas."
            : "100 % lliure de palla tècnica i dIAgrames."}
        </h2>

        {lang === "en" && (
          <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
            Just the story of why I built a fake software company and tested
            four AIs in Spanish and Catalan. Thus begins the tale of how I
            regained the ability to write in prose after all that{" "}
            <code className="px-1.5 py-0.5 rounded bg-navy-950 border border-navy-700 text-emerald-300 text-xs">
              print(&quot;code&quot;)
            </code>
            .
          </p>
        )}
        {lang === "es" && (
          <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
            O por qué me inventé una empresa de software y puse a prueba cuatro
            IAs en español y catalán. Un relato sobre cómo recuperé la capacidad
            de escribir en prosa después de tanto{" "}
            <code className="px-1.5 py-0.5 rounded bg-navy-950 border border-navy-700 text-emerald-300 text-xs">
              print(&quot;código&quot;)
            </code>
            .
          </p>
        )}
        {lang === "ca" && (
          <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
            O per què em vaig inventar una empresa de programari i vaig posar a
            prova quatre IA en castellà i català. Un relat sobre com vaig
            recuperar la capacitat d&apos;escriure en prosa després de tant{" "}
            <code className="px-1.5 py-0.5 rounded bg-navy-950 border border-navy-700 text-emerald-300 text-xs">
              print(&quot;codi&quot;)
            </code>
            .
          </p>
        )}

        {/* Reader Note with clickable Overview button & hyperlinked README */}
        <div className="rounded-xl border border-navy-700/90 bg-navy-900/75 px-4 py-3 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
          <Info className="h-4 w-4 text-emerald-300 shrink-0 mt-0.5" />
          {lang === "en" && (
            <p>
              <strong className="text-slate-100">Reader note:</strong> This
              walkthrough is written in plain, accessible language for all
              readers – and doubles as a live sample of EN / ES / CA
              transcreation. For the full methodology, metrics, and raw audit
              data, check the{" "}
              <button
                type="button"
                onClick={() => {
                  onNavigateTab("overview");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200 font-medium"
              >
                Executive Overview
              </button>{" "}
              or{" "}
              <a
                href={repoReadmeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200 font-medium inline-flex items-center gap-1"
              >
                click here
                <ExternalLink className="h-3 w-3" />
              </a>{" "}
              to read the technical documentation on GitHub.
            </p>
          )}
          {lang === "es" && (
            <p>
              <strong className="text-slate-100">Nota al lector:</strong> Este
              relato está escrito en un lenguaje cercano y divulgativo para todo
              tipo de lectores –y sirve también como muestra en vivo de
              transcreación en EN / ES / CA. Para ver la metodología completa,
              las métricas y los datos brutos de la auditoría, consulta el{" "}
              <button
                type="button"
                onClick={() => {
                  onNavigateTab("overview");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200 font-medium"
              >
                Resumen Ejecutivo
              </button>{" "}
              o{" "}
              <a
                href={repoReadmeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200 font-medium inline-flex items-center gap-1"
              >
                haz clic aquí
                <ExternalLink className="h-3 w-3" />
              </a>{" "}
              para leer la documentación técnica en GitHub.
            </p>
          )}
          {lang === "ca" && (
            <p>
              <strong className="text-slate-100">Nota al lector:</strong> Aquest
              relat està escrit en un llenguatge planer i divulgatiu per a tota
              mena de lectors –i serveix també com a mostra en directe de
              transcreació en EN / ES / CA. Per veure la metodologia completa,
              les mètriques i les dades brutes de l&apos;auditoria, consulta el{" "}
              <button
                type="button"
                onClick={() => {
                  onNavigateTab("overview");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200 font-medium"
              >
                Resum Executiu
              </button>{" "}
              o{" "}
              <a
                href={repoReadmeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200 font-medium inline-flex items-center gap-1"
              >
                fes clic aquí
                <ExternalLink className="h-3 w-3" />
              </a>{" "}
              per llegir la documentació tècnica a GitHub.
            </p>
          )}
        </div>
      </section>

      {/* Section 1: When It Began */}
      <section className="rounded-2xl border border-navy-700 bg-navy-800/90 p-6 md:p-7 space-y-4">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-xl border border-sky-500/30 bg-sky-500/10 flex items-center justify-center text-sky-300 shrink-0 mt-0.5">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-sky-300">
              {lang === "en"
                ? "01 · Origin of the idea"
                : lang === "es"
                ? "01 · Origen de la idea"
                : "01 · Origen de la idea"}
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-white">
              {lang === "en"
                ? "When It Began"
                : lang === "es"
                ? "Cuándo empezó"
                : "Quan va començar tot"}
            </h3>
          </div>
        </div>

        {lang === "en" && (
          <div className="space-y-3.5 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <p>
              While everyone was debating whether AI would drive the common
              translator to extinction, I was far more interested in popping the
              hood, checking the engine, and pinpointing exactly where it breaks
              – and where we&apos;re needed.
            </p>
            <p>
              After seven years in software localization, subtitling, and
              Linguistic Quality Assurance, I had a hunch: stuffing a chatbot
              with tons of user manuals might make it more sufferable than some
              humans in its field, but it won&apos;t magically make it speak
              natural Spanish or Catalan – a language that knows interference
              (and <em>intraference</em>) well enough.
            </p>
            <p>
              So instead of just{" "}
              <strong className="text-white">LinkedRantIn&apos;</strong> about
              it, I did what any self-respecting{" "}
              <s className="text-slate-500">language</s> nerd with a DIY mindset
              would do: I wrestled with Python, invented a fictional SaaS
              company (<strong className="text-white">NovaChat</strong>), built
              a real testing lab, and watched four real AI models play the
              weirdest Parcheesi game ever.
            </p>
          </div>
        )}

        {lang === "es" && (
          <div className="space-y-3.5 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <p>
              Mientras todos debatían si la IA conseguiría extinguir al
              traductor común, a mí me atraía más la idea de abrir el capó,
              revisar el motor y localizar exactamente dónde falla y dónde nos
              necesitan.
            </p>
            <p>
              Tras siete años en localización de software, subtitulación y
              control de calidad lingüística (LQA), tenía una corazonada: si
              atiborramos a un chatbot con toneladas de manuales de usuario,
              quizá nos resulte más tolerable que algunos humanos en su sector,
              pero no va a conseguir que, por arte de magia, hable con
              naturalidad español o catalán –una lengua que conoce la
              interferencia (y la <em>intraferencia</em>) de sobra.
            </p>
            <p>
              Así que, en lugar de limitarme a los{" "}
              <strong className="text-white">LinkedInproperios</strong>, hice lo
              único que un verdadero{" "}
              <s className="text-slate-500">lingüista</s> friki con iniciativa
              podía hacer: batallé con Python, me inventé una empresa SaaS
              ficticia (<strong className="text-white">NovaChat</strong>), monté
              un laboratorio de pruebas real y puse a cuatro modelos reales de
              IA a jugar la partida de parchís más esperpéntica posible.
            </p>
          </div>
        )}

        {lang === "ca" && (
          <div className="space-y-3.5 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <p>
              Mentre tothom debatia si el traductor comú sobreviuria a
              l&apos;IApocalipsi, a mi m&apos;atreia molt més la idea
              d&apos;obrir el capó, revisar el motor i localitzar exactament
              quin és el diagnòstic i què podem aportar.
            </p>
            <p>
              Després de set anys en localització de programari, subtitulació i
              control de qualitat lingüística (LQA), tenia un pressentiment: si
              afartem un xatbot amb carretades de guies d&apos;usuari,
              possiblement el tornarem més raonable que uns quants humans al seu
              sector, però això per si sol no servirà perquè aprengui a parlar
              fluïdament castellà o català –una llengua que coneix la
              interferència (i la <em>intraferència</em>) amb escreix.
            </p>
            <p>
              Així que, en comptes de limitar-me als{" "}
              <strong className="text-white">LinkedInproperis</strong>, vaig fer
              l&apos;única cosa que un autèntic{" "}
              <s className="text-slate-500">lingüista</s> friki amb iniciativa
              podia fer: vaig batallar amb Python, em vaig inventar una empresa
              SaaS fictícia (<strong className="text-white">NovaChat</strong>),
              vaig muntar un laboratori de proves real i vaig mirar com quatre
              models reals d&apos;IA jugaven la partida de parxís més
              estrambòtica possible.
            </p>
          </div>
        )}
      </section>

      {/* Section 2: How It Works (Traffic-light badges: 1 rose, 2 amber, 3 emerald) */}
      <section className="rounded-2xl border border-navy-700 bg-navy-800/90 p-6 md:p-7 space-y-4">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-xl border border-indigo-400/30 bg-indigo-500/10 flex items-center justify-center text-indigo-300 shrink-0 mt-0.5">
            <Wrench className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-indigo-300">
              {lang === "en"
                ? "02 · 3 QA stages, zero jargon"
                : lang === "es"
                ? "02 · 3 fases de QA, sin jerga"
                : "02 · 3 fases de QA, sense argot"}
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-white">
              {lang === "en"
                ? "How It Works"
                : lang === "es"
                ? "Cómo funciona"
                : "Com funciona"}
            </h3>
          </div>
        </div>

        {lang === "en" && (
          <p className="text-sm md:text-[15px] text-slate-300 leading-relaxed">
            Even though I like to picture it as a three-layer chocolate cake,
            imagine it as a multilingual customer support bot moving down a{" "}
            <strong className="text-white">three</strong>-stage quality-control
            conveyor belt, where I put it through 6 runs against four AI models
            using everyday questions and a few cheeky tricks of my own:
          </p>
        )}
        {lang === "es" && (
          <p className="text-sm md:text-[15px] text-slate-300 leading-relaxed">
            Aunque a mí me guste imaginármelo como una tarta tres chocolates,
            visualizadlo como un bot multilingüe de atención al cliente pasando
            por una cinta de control de calidad con{" "}
            <strong className="text-white">tres</strong> fases, donde lo puse a
            prueba durante 6 rondas contra cuatro modelos de IA con preguntas
            habituales y alguna que otra triquiñuela:
          </p>
        )}
        {lang === "ca" && (
          <p className="text-sm md:text-[15px] text-slate-300 leading-relaxed">
            Per molt que a mi m&apos;agradi imaginar-m&apos;ho com un pastís de
            tres xocolates, visualitzeu-ho com un bot multilingüe d&apos;atenció
            al client recorrent una cinta de control de qualitat amb{" "}
            <strong className="text-white">tres</strong> fases, on el vaig posar
            a prova en <strong className="text-white">sis</strong> tongades
            contra quatre models d&apos;IA, emprant preguntes freqüents i un
            reguitzell de tripijocs:
          </p>
        )}

        {lang === "en" && (
          <ol className="space-y-3">
            <li className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex items-start gap-3.5">
              <span className="h-6 w-6 rounded-full bg-rose-400/20 border border-rose-400/45 text-rose-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <div className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">
                  Stage 1 – The Checklist (Python robot work):
                </strong>{" "}
                A small Python script checks the mechanical stuff humankind
                shouldn&apos;t waste time on: broken code variables, text
                overflowing the mobile UI, approved glossary terms, missing
                Spanish{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-sky-200 text-xs">
                  ¿
                </code>{" "}
                marks, or Catalan typos like writing{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-rose-200 text-xs">
                  intel.ligència
                </code>{" "}
                with a normal dot instead of{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                  intel·ligència
                </code>{" "}
                with a middle dot.
              </div>
            </li>

            <li className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex items-start gap-3.5">
              <span className="h-6 w-6 rounded-full bg-amber-400/20 border border-amber-400/45 text-amber-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <div className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">
                  Stage 2 – The Stress Test (with an AI referee):
                </strong>{" "}
                Next, I set up a realistic scenario with four models facing real
                customer questions and a few cheeky traps.
              </div>
            </li>

            <li className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex items-start gap-3.5">
              <span className="h-6 w-6 rounded-full bg-emerald-400/20 border border-emerald-400/45 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <div className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">
                  Stage 3 – Bilingual Human Review (the white-glove test):
                </strong>{" "}
                Finally, I sat down and read all 72 model replies myself, in an
                attempt to justify my linguistics studies. No skipping, no
                guessing – catching subtle grammar slips, unnatural phrasing,
                and extrapolations that require a Product Owner&apos;s call (
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-violet-200 text-xs">
                  QUERY
                </code>
                ), while measuring how much time we have left until an army of
                chatbots enslaves us.
              </div>
            </li>
          </ol>
        )}

        {lang === "es" && (
          <ol className="space-y-3">
            <li className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex items-start gap-3.5">
              <span className="h-6 w-6 rounded-full bg-rose-400/20 border border-rose-400/45 text-rose-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <div className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">
                  Fase 1 – El checklist (el trabajo robótico):
                </strong>{" "}
                Un pequeño script de Python revisa lo mecánico en lo que la
                humanidad no debería perder el tiempo: variables de código
                rotas, texto que se desborda en la interfaz móvil, términos de
                glosario, signos de apertura{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-sky-200 text-xs">
                  ¿
                </code>{" "}
                que faltan en español o erratas en catalán como escribir{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-rose-200 text-xs">
                  intel.ligència
                </code>{" "}
                con un punto normal en vez de{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                  intel·ligència
                </code>{" "}
                con punto volado.
              </div>
            </li>

            <li className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex items-start gap-3.5">
              <span className="h-6 w-6 rounded-full bg-amber-400/20 border border-amber-400/45 text-amber-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <div className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">
                  Fase 2 – La prueba de estrés (con una IA como árbitro):
                </strong>{" "}
                Después, planteé un escenario realista con cuatro modelos
                enfrentándose a dudas reales de un cliente y a las triquiñuelas
                de un servidor.
              </div>
            </li>

            <li className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex items-start gap-3.5">
              <span className="h-6 w-6 rounded-full bg-emerald-400/20 border border-emerald-400/45 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <div className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">
                  Fase 3 – Revisión humana bilingüe (la prueba del algodón):
                </strong>{" "}
                Por último, me senté a leer yo mismo las 72 respuestas, en un
                intento de justificar mis estudios de lingüística. Sin saltarme
                nada, sin suponer nada –detectando fallos sutiles de gramática,
                falta de naturalidad y extrapolaciones que requieren consultar
                al Product Owner (
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-violet-200 text-xs">
                  QUERY
                </code>
                ), mientras calculaba cuánto tiempo nos queda hasta que un
                ejército de chatbots nos esclavice.
              </div>
            </li>
          </ol>
        )}

        {lang === "ca" && (
          <ol className="space-y-3">
            <li className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex items-start gap-3.5">
              <span className="h-6 w-6 rounded-full bg-rose-400/20 border border-rose-400/45 text-rose-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <div className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">
                  Fase 1 – El checklist (la feina robòtica):
                </strong>{" "}
                Un petit script de Python revisa tot allò mecànic en què la
                humanitat no hauria de perdre el temps: variables de codi
                trencades, text que es desborda a la interfície mòbil, termes de
                glossari, signes d&apos;obertura{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-sky-200 text-xs">
                  ¿
                </code>{" "}
                que falten en castellà o errades en català com escriure{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-rose-200 text-xs">
                  intel.ligència
                </code>{" "}
                amb un punt normal en comptes d&apos;
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                  intel·ligència
                </code>{" "}
                amb el punt volat (
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                  l·l
                </code>
                ).
              </div>
            </li>

            <li className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex items-start gap-3.5">
              <span className="h-6 w-6 rounded-full bg-amber-400/20 border border-amber-400/45 text-amber-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <div className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">
                  Fase 2 – La prova d&apos;estrès (amb una IA com a àrbitre):
                </strong>{" "}
                Després, vaig plantejar un escenari versemblant, on quatre
                models havien de fer front als dubtes concrets d&apos;un client
                i als embolics d&apos;un humil servidor.
              </div>
            </li>

            <li className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex items-start gap-3.5">
              <span className="h-6 w-6 rounded-full bg-emerald-400/20 border border-emerald-400/45 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <div className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">
                  Fase 3 – Revisió humana bilingüe (la prova del cotó):
                </strong>{" "}
                Finalment, em vaig asseure a llegir jo mateix les 72 respostes,
                en un intent de justificar els meus estudis de lingüística.
                Sense saltar-me res, sense suposar res –identificant errades
                gramaticals subtils, manca de naturalitat i extrapolacions que
                cal consultar amb el <em>Product Owner</em> (
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-violet-200 text-xs">
                  QUERY
                </code>
                ), mentre estimava quant de temps ens queda fins que ens
                esclavitzi un exèrcit de xatbots.
              </div>
            </li>
          </ol>
        )}
      </section>

      {/* Section 3: What Happened */}
      <section className="rounded-2xl border border-navy-700 bg-navy-800/90 p-6 md:p-7 space-y-4">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-xl border border-amber-500/30 bg-amber-500/10 flex items-center justify-center text-amber-300 shrink-0 mt-0.5">
            <Lightbulb className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              {lang === "en"
                ? "03 · The key findings"
                : lang === "es"
                ? "03 · Hallazgos clave"
                : "03 · Troballes clau"}
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-white">
              {lang === "en"
                ? "What Happened"
                : lang === "es"
                ? "Qué pasó"
                : "Què va passar"}
            </h3>
          </div>
        </div>

        {lang === "en" && (
          <ul className="space-y-3 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <li className="rounded-xl border border-rose-500/25 bg-rose-500/[0.05] p-4">
              <strong className="text-rose-200">
                Without a manual, models become confidently wrong SmartA(I)sses.
              </strong>{" "}
              The ungrounded Flash-Lite{" "}
              <s className="text-slate-500">walk of shame</s> baseline featured
              a whimsical €12 Pro plan, a fanciful 50% student discount, and
              gratuitous tickets to Never-Menu Land (8 Critical hallucinations
              in 12 questions).
            </li>

            <li className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4">
              <strong className="text-emerald-200">
                Give them the facts, and critical hallucinations vanished.
              </strong>{" "}
              Once I handed the models real policies and a UI menu map,{" "}
              <strong className="text-white">critical</strong> factual
              hallucinations dropped from{" "}
              <strong className="text-white">8</strong> in the baseline run to{" "}
              <strong className="text-white">0</strong> across all five grounded
              runs on the four models.
            </li>

            <li className="rounded-xl border border-indigo-400/25 bg-indigo-500/[0.06] p-4 space-y-2">
              <p>
                <strong className="text-indigo-200">
                  &ldquo;Large Language Model&rdquo; doesn&apos;t necessarily
                  mean &ldquo;Right Language Model.&rdquo;
                </strong>{" "}
                Even with the correct facts, there were three recurring
                problems:
              </p>
              <p>
                <strong className="text-white">First,</strong> Spanish menu
                names kept sneaking into Catalan replies.
              </p>
              <p>
                <strong className="text-white">Second,</strong> they scored some
                Spanish loan <s className="text-slate-500">goals</s> words;
                Castilianisms like{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-indigo-200 text-xs">
                  reembolsen
                </code>{" "}
                stormed into the Catalan area.
              </p>
              <p>
                <strong className="text-white">Third,</strong> models clung to
                Catalan diacritics (
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-indigo-200 text-xs">
                  vés
                </code>
                ) abolished under the 2016 IEC (
                <em>Institute for Catalan Studies</em>) spelling reform – way
                before Gemini took its A1 language test.
              </p>
            </li>

            <li className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4">
              <strong className="text-amber-200">
                The human check, the cherry on top.
              </strong>{" "}
              Two sneaky Catalan grammar errors dodged the code: a mutant clitic
              pronoun (
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-amber-200 text-xs">
                se&apos;te cobrarà
              </code>
              ) when it should be{" "}
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                se&apos;t cobrarà
              </code>
              , and a model that – in a first-person empathy outburst – promised
              the user that &ldquo;we write to support&rdquo; (
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-amber-200 text-xs">
                escrivim
              </code>
              ) instead of telling them to do it themselves (
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                escriu
              </code>
              ). Code only catches what it can identify, but the human eye
              remains essential for accuracy and authenticity.
            </li>
          </ul>
        )}

        {lang === "es" && (
          <ul className="space-y-3 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <li className="rounded-xl border border-rose-500/25 bg-rose-500/[0.05] p-4">
              <strong className="text-rose-200">
                Sin manual, las IAs tienden a la cuñadIA: se equivocan con un
                descaro pasmoso.
              </strong>{" "}
              En la ejecución sin <s className="text-slate-500">sentido</s>{" "}
              guía de Flash-Lite, el chatbot se inventaba alegremente un plan
              Pro de 12 €, prometía un falso descuento del 50 % para estudiantes
              o desterraba a los usuarios al país de No Encaja Más (8
              alucinaciones críticas en 12 preguntas).
            </li>

            <li className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4">
              <strong className="text-emerald-200">
                Con los datos, las alucinaciones críticas desaparecieron.
              </strong>{" "}
              En cuanto proporcioné a los modelos las reglas reales y el mapa de
              menús, disminuyeron las alucinaciones factuales críticas de{" "}
              <strong className="text-white">8</strong> en la ejecución base a{" "}
              <strong className="text-white">0</strong> en las cinco ejecuciones
              con contexto sobre los cuatro modelos.
            </li>

            <li className="rounded-xl border border-indigo-400/25 bg-indigo-500/[0.06] p-4 space-y-2">
              <p>
                <strong className="text-indigo-200">
                  «Modelo Extenso de Lenguaje» no implica necesariamente «Modelo
                  Exacto de Lenguaje».
                </strong>{" "}
                Incluso con los datos correctos, se repetían tres problemas
                evidentes:
              </p>
              <p>
                <strong className="text-white">Primero,</strong> se colaban
                nombres de menú en español dentro de algunas frases en la
                versión en catalán.
              </p>
              <p>
                <strong className="text-white">Segundo,</strong> se comían algún
                gol en <em>catanyol</em>; castellanismos en claro fuera de juego
                como{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-indigo-200 text-xs">
                  reembolsen
                </code>{" "}
                lograron batir la portería catalana.
              </p>
              <p>
                <strong className="text-white">Tercero,</strong> los modelos se
                aferraban a acentos diacríticos (
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-indigo-200 text-xs">
                  vés
                </code>
                ) abolidos en la reforma ortográfica del IEC de 2016 –cuando
                Gemini aún tenía que aprobar el A1 de lengua.
              </p>
            </li>

            <li className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4">
              <strong className="text-amber-200">
                La revisión humana siempre gana.
              </strong>{" "}
              Dos <em>sigilosos</em> errores de gramática catalana consiguieron
              burlar al código: un pronombre clítico mutante (
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-amber-200 text-xs">
                se&apos;te cobrarà
              </code>
              ) cuando debería ser{" "}
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                se&apos;t cobrarà
              </code>{" "}
              y un modelo tirando de empatía y de 1.ª persona del plural:
              prometiéndole al usuario que «escribimos a soporte» (
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-amber-200 text-xs">
                escrivim
              </code>
              ) en lugar de pedirle que lo hiciera por su cuenta (
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                escriu
              </code>
              ). El código solo caza lo que puede identificar, así que el ojo
              humano sigue siendo imprescindible para garantizar naturalidad y
              precisión.
            </li>
          </ul>
        )}

        {lang === "ca" && (
          <ul className="space-y-3 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <li className="rounded-xl border border-rose-500/25 bg-rose-500/[0.05] p-4">
              <strong className="text-rose-200">
                Sense manual, les IA tendeixen a la cunyadIA: s&apos;equivoquen
                sense vergonya ni recança.
              </strong>{" "}
              A l&apos;execució sense <s className="text-slate-500">sentit</s>{" "}
              guiatge de Flash-Lite, el xatbot s&apos;inventava de bon grat un
              pla Pro de 12 €, prometia un fals descompte del 50 % per a
              estudiants o desterrava els usuaris al país de Mai Menús (8
              al·lucinacions crítiques en 12 preguntes).
            </li>

            <li className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4">
              <strong className="text-emerald-200">
                Amb les dades, les al·lucinacions crítiques van desaparèixer.
              </strong>{" "}
              Tan bon punt vaig passar als models les regles reals i el mapa de
              menús, les al·lucinacions factuals crítiques van baixar de{" "}
              <strong className="text-white">8</strong> a l&apos;execució base
              fins a <strong className="text-white">0</strong> en les cinc
              execucions amb context sobre els quatre models.
            </li>

            <li className="rounded-xl border border-indigo-400/25 bg-indigo-500/[0.06] p-4 space-y-2">
              <p>
                <strong className="text-indigo-200">
                  «Model de Llenguatge Extens» no implica necessàriament «Model
                  de Llenguatge Excels».
                </strong>{" "}
                Fins i tot amb les dades correctes, hi havia tres problemes que
                persistien:
              </p>
              <p>
                <strong className="text-white">Primer,</strong>{" "}
                s&apos;esmunyien noms de menú en castellà en diverses línies de
                la versió en català.
              </p>
              <p>
                <strong className="text-white">Segon,</strong> s&apos;anotaven
                autogols en <em>catanyol</em>; castellanismes en clar fora de
                joc com{" "}
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-indigo-200 text-xs">
                  reembolsen
                </code>{" "}
                van batre la porteria catalana.
              </p>
              <p>
                <strong className="text-white">Tercer,</strong> els models
                s&apos;arrapaven als accents diacrítics (
                <code className="px-1.5 py-0.5 rounded bg-navy-950 text-indigo-200 text-xs">
                  vés
                </code>
                ) abolits en la reforma ortogràfica de l&apos;IEC del 2016 –quan
                la Gemini encara no s&apos;havia tret l&apos;A1 de llengua.
              </p>
            </li>

            <li className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4">
              <strong className="text-amber-200">
                La revisió humana és la que mana.
              </strong>{" "}
              Dues errades de gramàtica catalana van aconseguir burlar el codi:
              un pronom feble mutant (
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-amber-200 text-xs">
                se&apos;te cobrarà
              </code>
              ) en comptes de{" "}
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                se&apos;t cobrarà
              </code>{" "}
              i un model canviant a la 1a persona del plural (
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-amber-200 text-xs">
                escrivim
              </code>
              ) en un rampell d&apos;empatia amb l&apos;usuari, prometent-li que
              «escrivim al servei d&apos;assistència» en lloc de demanar-li que
              ho fes pel seu compte (
              <code className="px-1.5 py-0.5 rounded bg-navy-950 text-emerald-200 text-xs">
                escriu
              </code>
              ). El codi només pot caçar allò que pot identificar, així que
              l&apos;ull humà continua sent cabdal per garantir naturalitat i
              precisió.
            </li>
          </ul>
        )}
      </section>

      {/* Section 4: Why It Matters */}
      <section className="rounded-2xl border border-navy-700 bg-navy-800/90 p-6 md:p-7 space-y-4">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center text-emerald-300 shrink-0 mt-0.5">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
              {lang === "en"
                ? "04 · Because time matters"
                : lang === "es"
                ? "04 · Porque el tiempo importa"
                : "04 · Perquè el temps importa"}
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-white">
              {lang === "en"
                ? "Why It Matters"
                : lang === "es"
                ? "Para qué sirve"
                : "Per a què serveix"}
            </h3>
          </div>
        </div>

        {lang === "en" && (
          <div className="space-y-3.5 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <p>
              In real localization and AI teams, time is the scarcest resource
              on the table.
            </p>
            <p>
              If you ask senior translators to hunt for double spaces, broken
              placeholders, or obvious glossary mistakes one by one, you&apos;ll
              burn their time and their sanity. On the flip side, blindly
              trusting full automation can lead to unnatural phrasing, a subtle
              grammar slip, or a swift customer switch... to another app.
            </p>
            <p className="rounded-xl border border-sky-500/25 bg-sky-500/[0.06] p-4 text-slate-100 font-medium">
              NovaChat is my blueprint for the sweet spot in between: automate
              the predictable and save our brainpower for the unpredictable.
            </p>
          </div>
        )}

        {lang === "es" && (
          <div className="space-y-3.5 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <p>
              En equipos de localización e IA reales, el recurso más valioso es
              el tiempo.
            </p>
            <p>
              Poner a traductores sénior a cazar dobles espacios, variables
              rotas o errores de glosario de uno en uno equivale a acabar con su
              tiempo y con su salud mental. Por otro lado, confiar ciegamente en
              la automatización total puede culminar en una frase antinatural o
              una patada gramatical en la cara de un patidifuso usuario.
            </p>
            <p className="rounded-xl border border-sky-500/25 bg-sky-500/[0.06] p-4 text-slate-100 font-medium">
              NovaChat es mi hoja de ruta para llegar al punto óptimo:
              automatizar lo predecible y reservar nuestro intelecto para lo
              impredecible.
            </p>
          </div>
        )}

        {lang === "ca" && (
          <div className="space-y-3.5 text-sm md:text-[15px] text-slate-300 leading-relaxed">
            <p>
              En equips reals d&apos;IA i localització, el temps és el recurs
              més valuós.
            </p>
            <p>
              Posar traductors sènior a enxampar dobles espais, variables
              trencades o errors de glossari un per un equival a esgotar el seu
              temps i la seva salut mental. D&apos;altra banda, confiar
              cegament en l&apos;automatització total pot acabar en una oració
              sense cap ni peus o una patinada gramatical fotent enlaire
              l&apos;experiència de l&apos;usuari.
            </p>
            <p className="rounded-xl border border-sky-500/25 bg-sky-500/[0.06] p-4 text-slate-100 font-medium">
              NovaChat és el meu full de ruta per arribar al punt òptim:
              automatitzar allò previsible i reservar el nostre intel·lecte per
              a allò impredictible.
            </p>
          </div>
        )}
      </section>

      {/* Footer Card: Limitations & Authorship */}
      <section className="rounded-2xl border border-navy-700 bg-navy-850/95 p-6 md:p-7 space-y-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <User className="h-4 w-4 text-sky-400" />
          {lang === "en"
            ? "Limitations and Authorship"
            : lang === "es"
            ? "Limitaciones y quién ha creado esto"
            : "Limitacions i qui ha creat això"}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300 leading-relaxed">
          <div className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-violet-300 font-semibold">
              {lang === "en"
                ? "Honest Limits and Scope"
                : lang === "es"
                ? "Autoría, alcance y límites razonables"
                : "Autoria, abast i límits raonables"}
            </div>
            {lang === "en" && (
              <>
                <p className="text-xs md:text-sm text-slate-300">
                  NovaChat is a small, reproducible method demo, not a massive
                  market <em>benchmark</em>. I chose 12 cases precisely because
                  I wanted to personally audit 100% of the 72 answers. Quality
                  over quantity. Since I wrote the questions, rules, and traps
                  myself, treat the scores as{" "}
                  <strong className="text-white">proof of method</strong> rather
                  than an indisputable ranking of the models.
                </p>
                <p className="text-xs text-slate-400 pt-1 border-t border-navy-800">
                  <strong className="text-slate-200">Authorship note:</strong> I
                  designed the MQM audit, test cases, adversarial traps,
                  bilingual glossary, judge rubric, and Python checks, and
                  audited 100% of model replies; I used AI coding tools to
                  accelerate the Next.js web interface scaffolding.
                </p>
              </>
            )}
            {lang === "es" && (
              <>
                <p className="text-xs md:text-sm text-slate-300">
                  NovaChat es una pequeña demostración de método reproducible,
                  no un <em>benchmark</em> masivo de mercado. Elegí 12 casos
                  precisamente porque quería auditar personalmente el 100 % de
                  las 72 respuestas. Más vale calidad que cantidad. Como yo
                  mismo escribí las preguntas, las reglas y las trampas, tomaos
                  las puntuaciones como{" "}
                  <strong className="text-white">prueba de método</strong> y no
                  como un ranking indiscutible de los modelos.
                </p>
                <p className="text-xs text-slate-400 pt-1 border-t border-navy-800">
                  <strong className="text-slate-200">Nota de autoría:</strong>{" "}
                  Diseñé la auditoría MQM, los casos de prueba, las trampas
                  adversarias, el glosario bilingüe, la rúbrica del juez y las
                  comprobaciones en Python, y audité el 100 % de las respuestas;
                  utilicé herramientas de IA como apoyo a la programación para
                  acelerar el montaje de la interfaz web en Next.js.
                </p>
              </>
            )}
            {lang === "ca" && (
              <>
                <p className="text-xs md:text-sm text-slate-300">
                  NovaChat és una petita demostració de mètode reproduïble, no
                  un <em>benchmark</em> massiu de mercat. Vaig triar 12 casos
                  justament perquè volia auditar personalment el 100 % de les 72
                  respostes. Millor qualitat que quantitat. Com que les
                  preguntes, les regles i les trampes les vaig escriure jo
                  mateix, preneu-vos les puntuacions com a{" "}
                  <strong className="text-white">prova de mètode</strong> i no
                  com un rànquing de models inapel·lable.
                </p>
                <p className="text-xs text-slate-400 pt-1 border-t border-navy-800">
                  <strong className="text-slate-200">Nota d&apos;autoria:</strong>{" "}
                  Vaig dissenyar l&apos;auditoria MQM, els casos de prova, les
                  trampes adversàries, el glossari bilingüe, la rúbrica del
                  jutge i les comprovacions en Python, i vaig auditar el 100 %
                  de les respostes; vaig fer servir eines d&apos;IA com a suport
                  a la programació per accelerar el muntatge de la interfície
                  web en Next.js.
                </p>
              </>
            )}
          </div>

          <div className="rounded-xl border border-navy-700/80 bg-navy-900/60 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              {/* No forced uppercase class so wordplay renders accurately */}
              <div className="text-xs font-mono tracking-wider text-sky-300 font-semibold">
                {lang === "en" && (
                  <>
                    THE HUMAN IN THE BACK
                    <span className="font-bold text-emerald-300">GROUNDING</span>
                  </>
                )}
                {lang === "es" && (
                  <>
                    EL ALGUIEN TRAS EL ALGO
                    <s className="text-slate-500">RITMO</s>
                  </>
                )}
                {lang === "ca" && (
                  <>
                    L&apos;AUTOR <s className="text-slate-500">MATISADOR</s>
                  </>
                )}
              </div>
              {lang === "en" && (
                <p className="text-xs md:text-sm text-slate-300">
                  I&apos;m <strong className="text-white">Eduard Aliod</strong>,
                  born and raised in Reus (Catalonia). A passionate musician and
                  restless language geek who realized in September 2026 that he
                  still wasn&apos;t geeky enough, and that aimlessly scrolling
                  through Netflix wasn&apos;t nearly as fun as aimlessly
                  scrolling through syntax errors. I bridge classic localization
                  (subtitling, UI, musical adaptation) with transcreation and AI
                  evaluation (LQA, auditing, <em>red-teaming</em>, multimodal).
                </p>
              )}
              {lang === "es" && (
                <p className="text-xs md:text-sm text-slate-300">
                  Soy <strong className="text-white">Eduard Aliod</strong>,
                  nacido y criado en Reus (Cataluña). Gandul frustrado, músico
                  apasionado y friki lingüístico inveterado, que se dio cuenta
                  en septiembre de 2026 de que todavía no era lo bastante friki,
                  y de que vagar sin rumbo por Netflix no molaba tanto como
                  vagar sin rumbo entre errores de sintaxis. Tiendo puentes
                  entre la localización clásica (subtitulación, interfaces de
                  usuario, adaptación musical), la transcreación y la evaluación
                  de IA (LQA, auditorías, <em>red-teaming</em>, multimodal).
                </p>
              )}
              {lang === "ca" && (
                <p className="text-xs md:text-sm text-slate-300">
                  Soc l&apos;
                  <strong className="text-white">Eduard Aliod</strong>, nascut i
                  criat a Reus (Catalunya). Gandul frustrat, músic apassionat i
                  friki lingüístic inveterat, que el setembre de 2026 es va
                  adonar que encara no era prou friki i que vagarejar per
                  Netflix no molava tant com vagarejar entre errors de sintaxi.
                  Faig de pont entre la localització clàssica (subtitulació,
                  interfícies d&apos;usuari, adaptació musical), la
                  transcreació i l&apos;avaluació d&apos;IA (LQA, auditoria,{" "}
                  <em>red-teaming</em>, multimodal).
                </p>
              )}
            </div>

            <div>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-500/45 bg-sky-500/15 hover:bg-sky-500/25 px-3.5 py-2 text-xs font-semibold text-sky-200 transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-300" />
                {lang === "en"
                  ? "Connect on LinkedIn"
                  : lang === "es"
                  ? "Conectar en LinkedIn"
                  : "Connectar a LinkedIn"}
                <ExternalLink className="h-3 w-3 opacity-75" />
              </a>
            </div>
          </div>
        </div>

        {/* Skills in action */}
        <div className="pt-1">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            {lang === "en"
              ? "Skills in action"
              : lang === "es"
              ? "Habilidades en acción"
              : "Habilitats en acció"}
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-lg border border-navy-600 bg-navy-900 text-xs font-medium text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="pt-3 border-t border-navy-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            {lang === "en"
              ? "Want to test the live AI chatbot, run Python LQA checks, or inspect the 28 MQM defects and 72 recorded replies?"
              : lang === "es"
              ? "¿Quieres probar el chatbot en vivo, ejecutar el validador de Python o inspeccionar los 28 defectos MQM y las 72 respuestas grabadas?"
              : "Vols provar el xatbot en directe, executar el validador de Python o inspeccionar els 28 defectes MQM i les 72 respostes enregistrades?"}
          </p>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onNavigateTab("sandbox");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-violet-400/45 bg-violet-500/20 hover:bg-violet-500/30 px-3.5 py-2.5 text-xs font-semibold text-violet-100 transition-colors"
            >
              {lang === "en"
                ? "Try the Live Chatbot"
                : lang === "es"
                ? "Probar el chatbot en vivo"
                : "Provar el xatbot en directe"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigateTab("overview");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-500/45 bg-sky-500/20 hover:bg-sky-500/30 px-4 py-2.5 text-xs sm:text-sm font-semibold text-sky-100 transition-colors"
            >
              {lang === "en"
                ? "Explore the Executive Overview"
                : lang === "es"
                ? "Explorar el resumen ejecutivo"
                : "Explorar el resum executiu"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}