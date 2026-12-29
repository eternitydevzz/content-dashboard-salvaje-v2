// Menú lateral en modo central (v2), por rol: el de la sección «menus» de docs/maqueta-nueva.html (D.7), con Métricas debajo de Calendario.
// Lo que se VE en el menú (MENU) va aparte de lo que el rol puede ABRIR (MENU + SIN_ENTRADA): eso último es lo que mira fueraDelRol.
// En modo local (sin central) la barra sigue con NAVEGACION de la v1 (navegacion.ts).
import {
  BadgeCheck,
  Building2,
  CalendarDays,
  ChartLine,
  CircleCheckBig,
  Film,
  FileText,
  Clapperboard,
  FlaskConical,
  GalleryHorizontal,
  Citrus,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  Link2,
  Palette,
  Pin,
  Radar,
  Scissors,
  ScrollText,
  Sparkles,
  Send,
  TriangleAlert,
  Users,
  Video,
  Wallet,
} from "lucide-react";
import type { ClaveTexto } from "@/i18n/textos";
import type { Rol } from "@/lib/central/tipos";
import { AJUSTES, type EnlaceNav } from "./navegacion";

export type ItemMenu = EnlaceNav | { grupo: ClaveTexto };

type Pantalla =
  | "inicio" | "competencia" | "guiones" | "publicar" | "metricas" | "reels" | "marca" | "clientes" | "equipo" | "clippers" | "cuentas"
  | "videos" | "editar" | "estilos" | "carruseles" | "jugo" | "fijados" | "calendario" | "brutos"
  | "revision" | "trials" | "publicado"
  | "pagos" | "formacion" | "logs" | "errores" | "claves" | "maestro" | "ajustes";
type Grupo = "|Ideas" | "|Crear" | "|Publicar" | "|Equipo" | "|Lo mío";

const PANTALLAS: Record<Pantalla, EnlaceNav> = {
  inicio: { href: "/", clave: "nav.bienvenida", icono: LayoutDashboard },
  // 20-dic (dueño): las pantallas del menú local (v1) vuelven al menú central, en su grupo.
  competencia: { href: "/competencia", clave: "nav.competencia", icono: Radar },
  // Front fácil · Fase 3: Guiones tiene pantalla propia; los brutos siguen en «Editar» (/videos).
  guiones: { href: "/guiones", clave: "f1.guiones", icono: FileText },
  publicar: { href: "/publicar", clave: "nav.publicar", icono: Send },
  metricas: { href: "/metricas", clave: "nav.metricas", icono: ChartLine },
  reels: { href: "/reels", clave: "nav.reels", icono: Film },
  marca: { href: "/marca", clave: "nav.marca", icono: BadgeCheck },
  clientes: { href: "/clientes", clave: "v2.nav.clientes", icono: Building2 },
  equipo: { href: "/equipo", clave: "nav.personas", icono: Users },
  clippers: { href: "/clippers", clave: "v2.nav.clippers", icono: Scissors },
  cuentas: { href: "/cuentas", clave: "nav.cuentas", icono: Link2 },
  videos: { href: "/videos", clave: "f1.videos", icono: Video },
  editar: { href: "/versiones", clave: "v2.nav.editar", icono: Clapperboard },
  estilos: { href: "/estilos", clave: "f1.estilos", icono: Palette },
  carruseles: { href: "/carruseles", clave: "nav.carruseles", icono: GalleryHorizontal },
  jugo: { href: "/jugo", clave: "nav.jugo", icono: Citrus },
  fijados: { href: "/fijados", clave: "nav.fijados", icono: Pin },
  calendario: { href: "/calendario", clave: "nav.calendario", icono: CalendarDays },
  brutos: { href: "/brutos", clave: "nav.mis_videos", icono: Video },
  revision: { href: "/revision", clave: "v2.nav.revision", icono: CircleCheckBig },
  trials: { href: "/trials", clave: "v2.nav.trials", icono: FlaskConical },
  publicado: { href: "/publicado", clave: "nav.lo_publicado", icono: ChartLine },
  pagos: { href: "/pagos", clave: "v2.nav.pagos", icono: Wallet },
  formacion: { href: "/formacion", clave: "v2.nav.formacion", icono: GraduationCap },
  logs: { href: "/logs", clave: "nav.logs", icono: ScrollText },
  errores: { href: "/logs?pestana=errores", clave: "f1.errores", icono: TriangleAlert },
  claves: { href: "/sistema", clave: "f1.claude_mcp", icono: KeyRound },
  maestro: { href: "/maestro", clave: "d7.maestro.nav", icono: Sparkles },
  ajustes: AJUSTES,
};

/** Pantallas de la v1: otras pantallas las enlazan para cualquier rol, así que fueraDelRol no las bloquea. */
const DE_LA_V1 = new Set<Pantalla>(["competencia", "guiones", "publicar", "metricas", "reels", "marca", "videos"]);

const GRUPOS: Record<Grupo, ClaveTexto> = {
  "|Ideas": "f1.grupo_ideas",
  "|Crear": "nav.grupo_crear",
  "|Publicar": "nav.grupo_publicar",
  "|Equipo": "nav.grupo_equipo",
  "|Lo mío": "v2.grupo_lo_mio",
};

const MENU: Record<Rol, (Pantalla | Grupo)[]> = {
  // V2 · Clipping: el menú solo enseña lo del sistema de clippers; lo de crear contenido (ideas, estilos, carruseles…) no sale.
  superadmin: ["inicio", "calendario", "metricas", "|Crear", "videos", "|Publicar", "publicar", "revision", "|Equipo", "clientes", "equipo", "clippers", "pagos", "formacion", "ajustes"],
  admin: ["inicio", "calendario", "metricas", "|Crear", "videos", "|Publicar", "publicar", "revision", "|Equipo", "clientes", "equipo", "clippers", "pagos", "formacion", "ajustes"],
  director: ["inicio", "calendario", "metricas", "|Crear", "videos", "|Publicar", "publicar", "revision", "|Equipo", "equipo", "clippers", "pagos", "ajustes"],
  admin_clippers: ["inicio", "|Equipo", "equipo", "clippers", "pagos", "formacion", "ajustes"],
  clipper: ["inicio", "calendario", "|Crear", "videos", "|Publicar", "publicar", "revision", "|Lo mío", "pagos", "formacion", "ajustes"],
  usuario: ["inicio", "publicado", "brutos", "ajustes"],
};

/** Lo que el rol puede abrir aunque no salga en su menú. Quitar algo de aquí le CORTA la pantalla. */
// shortcut: lo de contenido sigue abriéndose por enlace (otras pantallas lo enlazan); quitarlo de aquí cuando se borren esas pantallas.
const SIN_ENTRADA: Record<Rol, Pantalla[]> = {
  superadmin: ["editar", "reels", "cuentas", "marca", "claves", "logs", "errores", "maestro", "competencia", "guiones", "estilos", "carruseles", "fijados", "jugo", "trials"],
  admin: ["editar", "reels", "cuentas", "marca", "logs", "errores", "maestro", "competencia", "guiones", "estilos", "carruseles", "fijados", "jugo", "trials"],
  director: ["editar", "reels", "cuentas", "marca", "maestro", "competencia", "guiones", "estilos", "carruseles", "fijados", "jugo", "trials"],
  admin_clippers: ["cuentas", "maestro"],
  clipper: ["editar", "cuentas", "maestro", "competencia", "guiones", "carruseles", "fijados", "jugo"],
  usuario: ["cuentas", "maestro"],
};

/** Nombres propios por rol, como `nombre()` de la maqueta: el clipper ve «Hoy», «Mis cuentas», «Mis pagos»; el usuario, «Mi panel». */
const NOMBRE_PROPIO: Partial<Record<Rol, Partial<Record<Pantalla, ClaveTexto>>>> = {
  clipper: { inicio: "v2.nav.hoy", revision: "v2.f4a.mis_envios", cuentas: "v2.nav.mis_cuentas", pagos: "v2.nav.mis_pagos" },
  usuario: { inicio: "v2.nav.mi_panel" },
};

function enlaceDe(rol: Rol, p: Pantalla): EnlaceNav {
  const propio = NOMBRE_PROPIO[rol]?.[p];
  return propio ? { ...PANTALLAS[p], clave: propio } : PANTALLAS[p];
}

/** El menú de un rol: enlaces y cabeceras de grupo, en el orden de la maqueta. */
export function menuDe(rol: Rol): ItemMenu[] {
  return MENU[rol].map((k) => {
    if (k.startsWith("|")) return { grupo: GRUPOS[k as Grupo] };
    return enlaceDe(rol, k as Pantalla);
  });
}

/** Todo lo que un rol puede abrir: su menú y lo que tiene sin entrada. Lo usan fueraDelRol, el buscador y los títulos. */
export function pantallasDe(rol: Rol): EnlaceNav[] {
  return [...MENU[rol].filter((k): k is Pantalla => !k.startsWith("|")), ...SIN_ENTRADA[rol]].map((p) => enlaceDe(rol, p));
}

/** Solo los enlaces de un menú (sin las cabeceras de grupo). */
export function enlacesDe(menu: ItemMenu[]): EnlaceNav[] {
  return menu.filter((i): i is EnlaceNav => !("grupo" in i));
}

/** ¿Está `ruta` (o su detalle) entre estos enlaces? Inicio («/») no cuenta; «?pestana=» y «#» se ignoran. */
function entre(ruta: string, enlaces: EnlaceNav[]): boolean {
  return enlaces.some(({ href }) => {
    const h = href.replace(/[?#].*$/, "");
    return h !== "/" && (ruta === h || ruta.startsWith(`${h}/`));
  });
}

/**
 * Auditoría 20-dic §6.3: ¿es `ruta` una pantalla de la v2 que este rol no puede abrir? Su API daría 403 («fallo de red»).
 * Que no salga en su menú no cuenta (D.7: /cuentas, /versiones… se abren desde otra pantalla). Solo mira las de la tabla v2: las de la v1 (/publicar, /videos, /marca…) las enlazan otras pantallas.
 */
export function fueraDelRol(rol: Rol, ruta: string): boolean {
  return entre(ruta, DE_LA_V2) && !entre(ruta, pantallasDe(rol));
}

const DE_LA_V2 = Object.entries(PANTALLAS).filter(([k]) => !DE_LA_V1.has(k as Pantalla)).map(([, e]) => e);
/** Pantallas que solo existen con el central: en modo local su API responde 404 «sin central». */
const SOLO_CENTRAL = (["clientes", "equipo", "clippers", "pagos", "formacion"] as const).map((k) => PANTALLAS[k]);

/**
 * L17 (auditoría 21-dic): ¿se deja montar la pantalla de `ruta`, abierta a mano? Una de la tabla v2 espera a saber el rol (si
 * no, su API da 403 antes del aviso de §6.3); con rol decide fueraDelRol; en modo local, las de SOLO_CENTRAL no se montan.
 * null = se monta.
 */
export function sinMontar(estado: { sesion: boolean; rol?: Rol; central?: boolean } | null, ruta: string): "esperar" | "rol" | "local" | null {
  if (!entre(ruta, DE_LA_V2)) return null;
  if (!estado) return "esperar";
  if (estado.rol) return fueraDelRol(estado.rol, ruta) ? "rol" : null;
  return estado.sesion && !estado.central && entre(ruta, SOLO_CENTRAL) ? "local" : null;
}
