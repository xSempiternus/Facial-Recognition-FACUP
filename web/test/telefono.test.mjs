// Pruebas de src/lib/telefono.ts (Node con tipos borrados: `npm test`).
import assert from "node:assert/strict";
import { test } from "node:test";
import { enlaceWhatsApp, mensajeFaltas, normalizarTelefono, primerNombre, telefonoLegible } from "../src/lib/telefono.ts";

test("normalizarTelefono acepta los formatos chilenos y rechaza el resto", () => {
  for (const v of ["912345678", "9 1234 5678", "56912345678", "+56 9 1234 5678", "0056912345678", "+56 (9) 1234-5678"]) {
    assert.equal(normalizarTelefono(v), "+56912345678", v);
  }
  for (const v of ["", "22345678", "+56 2 2345 6789", "81234567", "9123456789", "+54 9 11 1234 5678", "abc"]) {
    assert.equal(normalizarTelefono(v), null, v);
  }
  assert.equal(telefonoLegible("+56912345678"), "+56 9 1234 5678");
});

test("primerNombre toma la primera palabra con mayúscula", () => {
  assert.equal(primerNombre("carla pérez"), "Carla");
  assert.equal(primerNombre("  Tomás  Soto "), "Tomás");
  assert.equal(primerNombre(null), "");
});

test("mensajeFaltas arma el texto con nombres y cantidad", () => {
  assert.equal(
    mensajeFaltas({ tutor: "Carla Pérez", nombre: "Tomás Soto", faltas: 3 }),
    "Hola Carla, Tomás no ha venido a los últimos 3 entrenamientos, ¿está todo bien?",
  );
  assert.equal(mensajeFaltas({ tutor: null, nombre: "Tomás", faltas: 1 }), "Hola, Tomás no vino al último entrenamiento, ¿está todo bien?");
  assert.equal(mensajeFaltas({ tutor: "Carla", nombre: "Tomás", faltas: null }), "Hola Carla, Tomás ha faltado a los últimos entrenamientos, ¿está todo bien?");
  assert.equal(
    mensajeFaltas({ tutor: "Carla", nombre: "Tomás", faltas: 4, nuncaVino: true }),
    "Hola Carla, Tomás todavía no ha venido a ningún entrenamiento, ¿está todo bien?",
  );
});

test("enlaceWhatsApp usa wa.me con el número sin + y el texto codificado", () => {
  const texto = "Hola Carla, Tomás no ha venido a los últimos 3 entrenamientos, ¿está todo bien?";
  const url = enlaceWhatsApp("+56 9 1234 5678", texto);
  assert.ok(url);
  const u = new URL(url);
  assert.equal(u.origin + u.pathname, "https://wa.me/56912345678");
  assert.equal(u.searchParams.get("text"), texto);
  assert.ok(!url.includes(" "), "sin espacios sin codificar");
  assert.equal(enlaceWhatsApp(null, texto), null);
  assert.equal(enlaceWhatsApp("22345678", texto), null);
});
