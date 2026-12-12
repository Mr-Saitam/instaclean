<div align="center">

# 🛡️ InstaClean

**Descubrí quién no te sigue de vuelta en Instagram y limpiá tu cuenta en pocos clics.**

Sin instalar nada · Sin dar tu contraseña · 100% en tu navegador

[Español](#-cómo-usarlo) · [English](#-english)

</div>

---

## ✨ Qué hace

- 🔍 **Escanea** tus seguidos y tus seguidores con tu propia sesión.
- 👀 **No te siguen:** cuentas que seguís pero no te siguen de vuelta → *dejar de seguir*.
- 🙋 **No los seguís:** cuentas que te siguen pero vos no seguís → *quitar seguidor* (sin notificarles).
- ⭐ **Lista blanca:** protegé cuentas (amigos, marcas, artistas) para que nunca se seleccionen.
- 🔎 Búsqueda, selección múltiple, insignias de cuenta privada/verificada.
- 📄 Exportá la lista a **CSV** o copiá los usuarios.
- 🐢 **Modo seguro:** esperas aleatorias, pausas largas cada X acciones y espera automática si Instagram limita. Todo configurable.
- 🌙 Modo claro/oscuro automático · 🌐 Español o inglés (se detecta solo y se cambia en ⚙️ Ajustes).

## 🚀 Cómo usarlo

1. Entrá a **[instagram.com](https://www.instagram.com)** desde una computadora e iniciá sesión.
2. Abrí la consola del navegador:
   - **Windows / Linux:** `F12` o `Ctrl + Shift + J`
   - **Mac:** `⌘ + ⌥ + J` (Chrome) · `⌘ + ⌥ + I` (Firefox)
3. Copiá **todo** el contenido de [`instaclean.js`](./instaclean.js) (botón *Copy raw file* en GitHub) o usá la [página del proyecto](https://TU-USUARIO.github.io/instaclean/) con el botón **Copiar código**.
4. Pegalo en la consola y apretá **Enter**.
5. Tocá **Escanear mi cuenta**, elegí las cuentas y confirmá.

> [!NOTE]
> Si Chrome muestra *"Don't paste code into the DevTools Console…"*, escribí `allow pasting` (o `permitir pegar`), apretá Enter y volvé a pegar el script.

Si cerrás la ventana, volvé a pegar el script (o escribí `__instaclean.open()` en la consola) y se abre donde la dejaste.

## ⚙️ Ajustes de seguridad

Desde el ícono ⚙️ podés cambiar el **idioma** (Español / English) y estos valores:

| Ajuste | Por defecto |
| --- | --- |
| Espera entre acciones | 6 s (+ azar) |
| Acciones antes de una pausa larga | 10 |
| Duración de la pausa larga | 5 min |
| Espera si Instagram limita | 15 min |

Instagram limita cuántas acciones podés hacer por hora y por día. Si te bloquea temporalmente, InstaClean espera y reintenta; si se repite 3 veces seguidas, se detiene para proteger tu cuenta. **Recomendación:** no hagas más de 100–150 acciones por día.

## 🔒 Privacidad y seguridad

- El script **solo habla con `instagram.com`**, usando la sesión que ya tenés abierta. No hay servidores, analíticas ni dependencias externas.
- No pide ni lee tu contraseña.
- La lista blanca y los ajustes se guardan en el `localStorage` de tu navegador.
- Es un solo archivo legible: **leelo antes de pegarlo**. Nunca pegues en la consola código que no entiendas o de fuentes en las que no confíes.

## ❓ Preguntas frecuentes

**¿Funciona en el celular?** Está pensado para computadora. En Android podés usar un navegador con consola (por ejemplo, Kiwi o Eruda).

**El escaneo se queda quieto.** Instagram a veces pide una pausa en cuentas grandes; el script espera y reintenta solo. Si falla, recargá la página y probá de nuevo más tarde.

**¿Me pueden suspender la cuenta?** Automatizar acciones va en contra de los términos de Instagram. Los tiempos por defecto son conservadores, pero el riesgo nunca es cero. Usalo bajo tu responsabilidad.

## 🧑‍💻 Desarrollo

No hay build: todo está en [`instaclean.js`](./instaclean.js) (JavaScript puro, sin dependencias). La interfaz se monta en un Shadow DOM para no chocar con los estilos de Instagram, y usa los mismos endpoints que la web oficial (`/api/v1/friendships/...`).

¿Instagram cambió algo y dejó de andar? Abrí un *issue* con el error de la consola o mandá un *pull request*.

---

## 🌎 English

**InstaClean** shows who doesn't follow you back on Instagram and lets you unfollow them, or remove followers you don't follow, right from your browser. No install, no password, no external servers.

1. Log in at [instagram.com](https://www.instagram.com) on desktop.
2. Open the console (`F12` / `Ctrl+Shift+J` / `⌘+⌥+J`).
3. Paste the full contents of [`instaclean.js`](./instaclean.js) and press Enter (type `allow pasting` first if Chrome asks).
4. Click **Scan my account**, select accounts and confirm.

Actions are rate-limited on purpose (configurable in ⚙️). Automating actions is against Instagram's Terms; use at your own risk.

---

<sub>Proyecto independiente, sin relación con Instagram ni Meta. Licencia [MIT](./LICENSE).</sub>
