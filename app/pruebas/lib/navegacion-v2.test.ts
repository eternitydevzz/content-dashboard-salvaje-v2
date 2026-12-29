import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { menuDe, pantallasDe, fueraDelRol, type ItemMenu } from "@/componentes/navegacion-v2";
import { rutaDe } from "@/componentes/navegacion";
import { TEXTOS } from "@/i18n/textos";
import { ROLES, type Rol } from "@/lib/central/tipos";

const APP = path.resolve(__dirname, "../../src/app");

/** El menú en una lista: ruta de cada pantalla o «|Grupo». */
const forma = (items: ItemMenu[]) => items.map((i) => ("grupo" in i ? `|${TEXTOS.es[i.grupo]}` : i.href));

describe("menuDe(rol): la sección «menus» de docs/maqueta-nueva.html, con Métricas debajo de Calendario (D.7)", () => {
  const DIRECCION = ["/", "/calendario", "/metricas", "|Crear", "/videos", "|Publicar", "/publicar", "/revision", "|Equipo"] /* V2 · Clipping: sin lo de crear contenido */;
  const esperado: Record<Rol, string[]> = {
    superadmin: [...DIRECCION, "/clientes", "/equipo", "/clippers", "/pagos", "/formacion", "/ajustes"],
    admin: [...DIRECCION, "/clientes", "/equipo", "/clippers", "/pagos", "/formacion", "/ajustes"],
    // 19-dic (decisión del dueño): el director tiene Equipo, para fijar la meta diaria de los clippers.
    director: [...DIRECCION, "/equipo", "/clippers", "/pagos", "/ajustes"],
    admin_clippers: ["/", "|Equipo", "/equipo", "/clippers", "/pagos", "/formacion", "/ajustes"],
    clipper: ["/", "/calendario", "|Crear", "/videos", "|Publicar", "/publicar", "/revision", "|Lo mío", "/pagos", "/formacion", "/ajustes"],
    usuario: ["/", "/publicado", "/brutos", "/ajustes"],
  };
  for (const rol of ROLES) it(rol, () => expect(forma(menuDe(rol))).toEqual(esperado[rol]));

  it("nombres propios del clipper (Hoy, Mis cuentas, Mis pagos) y del usuario (Mi panel)", () => {
    const nombre = (rol: Rol, href: string) => TEXTOS.es[pantallasDe(rol).find((e) => e.href === href)!.clave];
    expect(nombre("clipper", "/")).toBe("Hoy");
    expect(nombre("clipper", "/cuentas")).toBe("Mis cuentas");
    expect(nombre("clipper", "/pagos")).toBe("Mis pagos");
    expect(nombre("clipper", "/revision")).toBe("Mis envíos");
    expect(nombre("director", "/revision")).toBe("Revisión");
    expect(nombre("usuario", "/")).toBe("Mi panel");
    expect(nombre("usuario", "/brutos")).toBe("Mis vídeos");
    expect(nombre("director", "/")).toBe("Inicio");
    expect(nombre("director", "/versiones")).toBe("Editar");
  });

  it("cada enlace tiene su página, su icono y su texto en los dos idiomas", () => {
    for (const rol of ROLES) {
      for (const e of pantallasDe(rol)) {
        expect(fs.existsSync(path.join(APP, rutaDe(e.href), "page.tsx")), `falta la página de ${e.href}`).toBe(true);
        expect(e.icono, `${e.href} sin icono`).toBeTruthy();
        expect(TEXTOS.es[e.clave], `es.${e.clave}`).toBeTruthy();
        expect(TEXTOS.en[e.clave], `en.${e.clave}`).toBeTruthy();
      }
      for (const i of menuDe(rol)) if ("grupo" in i) expect(TEXTOS.en[i.grupo]).toBeTruthy();
    }
  });
});

describe("D.7: salir del menú no quita acceso (ni lo da)", () => {
  // Congelado: lo que cada rol tenía en su menú antes de la D.7 (main, db54997), que era lo que podía abrir.
  const ANTES: Record<Rol, string[]> = {
    superadmin: ["/", "/clientes", "/equipo", "/clippers", "/cuentas", "/competencia", "/guiones", "/versiones", "/estilos", "/carruseles", "/fijados", "/jugo", "/calendario", "/publicar", "/revision", "/trials", "/metricas", "/reels", "/pagos", "/formacion", "/logs", "/logs?pestana=errores", "/sistema", "/ajustes", "/marca"],
    admin: ["/", "/clientes", "/equipo", "/clippers", "/cuentas", "/competencia", "/guiones", "/versiones", "/estilos", "/carruseles", "/fijados", "/jugo", "/calendario", "/publicar", "/revision", "/trials", "/metricas", "/reels", "/pagos", "/formacion", "/logs", "/logs?pestana=errores", "/ajustes", "/marca"],
    director: ["/", "/equipo", "/clippers", "/cuentas", "/competencia", "/guiones", "/versiones", "/estilos", "/carruseles", "/fijados", "/jugo", "/calendario", "/publicar", "/revision", "/trials", "/metricas", "/reels", "/pagos", "/ajustes", "/marca"],
    admin_clippers: ["/", "/equipo", "/clippers", "/cuentas", "/pagos", "/formacion", "/ajustes"],
    clipper: ["/", "/competencia", "/guiones", "/versiones", "/carruseles", "/fijados", "/jugo", "/calendario", "/publicar", "/revision", "/cuentas", "/pagos", "/formacion", "/ajustes"],
    usuario: ["/", "/publicado", "/brutos", "/cuentas", "/ajustes"],
  };
  /** Las de la v1 y Maestro: no se cortan a nadie. */
  const SIN_CORTE = ["/", "/competencia", "/guiones", "/publicar", "/metricas", "/reels", "/marca", "/videos", "/bienvenida", "/contrasena-nueva", "/maestro"]; // /maestro (28-dic): pantalla nueva, para todos los roles
  /** Todas las rutas de la app, de sus carpetas (las de detalle, con un id cualquiera). */
  const rutas = (dir = APP, base = ""): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
      d.isDirectory() ? (d.name === "api" ? [] : rutas(path.join(dir, d.name), `${base}/${d.name.replace(/^\[.*\]$/, "x")}`)) : d.name === "page.tsx" ? [base || "/"] : [],
    );

  it.each(ROLES)("%s: cada ruta de la app se abre o se corta igual que antes", (rol) => {
    const todas = rutas();
    expect(todas.length).toBeGreaterThanOrEqual(30);
    const podia = (r: string) => [...ANTES[rol].map(rutaDe), ...SIN_CORTE].some((h) => r === h || (h !== "/" && r.startsWith(`${h}/`)));
    const cortadas = todas.filter((r) => fueraDelRol(rol, r));
    expect(cortadas).toEqual(todas.filter((r) => !podia(r)));
  });
  it.each(ROLES)("%s: el buscador sigue teniendo todas las pantallas que tenía", (rol) => {
    const hrefs = pantallasDe(rol).map((e) => e.href);
    expect(hrefs).toEqual(expect.arrayContaining(ANTES[rol]));
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });
});

describe("fueraDelRol: pantallas del menú v2 que el rol no tiene (auditoría 20-dic §6.3)", () => {
  it("lo que está en el menú del rol (y su detalle) no está fuera", () => {
    expect(fueraDelRol("clipper", "/")).toBe(false);
    expect(fueraDelRol("clipper", "/carruseles/abc")).toBe(false);
    expect(fueraDelRol("clipper", "/revision")).toBe(false);
    expect(fueraDelRol("superadmin", "/logs")).toBe(false);
  });
  it("pantallas del menú de otro rol, sí", () => {
    expect(fueraDelRol("clipper", "/clientes")).toBe(true);
    expect(fueraDelRol("usuario", "/versiones/x")).toBe(true);
    expect(fueraDelRol("admin", "/sistema")).toBe(true);
    expect(fueraDelRol("clipper", "/logs")).toBe(true);
  });
  it("las rutas de la v1 que enlazan las pantallas (publicar, vídeos, marca…) no se bloquean", () => {
    for (const rol of ["clipper", "usuario", "admin_clippers"] as const)
      for (const r of ["/publicar", "/videos", "/marca", "/competencia", "/metricas", "/reels", "/bienvenida", "/contrasena-nueva"]) expect(fueraDelRol(rol, r)).toBe(false);
  });
});
