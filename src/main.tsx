import React, { useEffect, useState } from "react";

// BOLT_SAMPLECODE_START
import boltUxpLogo from "./assets/bolt-uxp.png";
import viteLogo from "./assets/vite.png";
import tsLogo from "./assets/typescript.png";
import sassLogo from "./assets/sass.png";
import reactLogo from "./assets/react.png";

import {
  uxp,
  indesign,
  photoshop,
  premierepro,
  illustrator,
  hybridPlugin,
} from "./globals";
import { api } from "./api/api";
// BOLT_SAMPLECODE_END

const id = uxp.entrypoints._pluginInfo.id;
// BOLT_WEBVIEW_START
import { webviewInitHost } from "./webview-setup-host";
import type { WebviewAPI } from "../webview-ui/src/webview";
// BOLT_WEBVIEW_END

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "uxp-panel": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { panelid?: string },
        HTMLElement
      >;
    }
  }
}

export const App = () => {
  const webviewUI = import.meta.env.VITE_BOLT_WEBVIEW_UI === "true";
  // BOLT_WEBVIEW_START
  let webviewAPIs: WebviewAPI[];
  let mainWebviewAPI: WebviewAPI;
  if (webviewUI) {
    useEffect(() => {
      webviewInitHost({ multi: true }).then(async (res) => {
        webviewAPIs = res;
        [mainWebviewAPI] = webviewAPIs; // for single webviews
        // [mainWebviewAPI, settingsWebviewAPI] = webviewAPIs; // for multi webviews
      });
    }, []);
  }
  // BOLT_WEBVIEW_END

  // BOLT_SAMPLECODE_START
  const [count, setCount] = useState(0);
  const increment = () => setCount((prev) => prev + 1);

  const hostName = (uxp.host.name as string).toLowerCase();

  //* Call Functions Conditionally by App
  // BOLT_PHXS_START
  if (hostName === "photoshop") {
    console.log("Hello from Photoshop", photoshop);
  }
  // BOLT_PHXS_END
  // BOLT_IDSN_START
  if (hostName === "indesign") {
    console.log("Hello from InDesign", indesign);
  }
  // BOLT_IDSN_END
  // BOLT_PPRO_START
  if (hostName === "premierepro") {
    console.log("Hello from Premiere Pro", premierepro);
  }
  // BOLT_PPRO_END
  // BOLT_ILST_START
  if (hostName === "illustrator") {
    console.log("Hello from Illustrator", illustrator);
  }
  // BOLT_ILST_END

  //* Or call the unified API object directly and the correct app function will be used
  const simpleAlert = () => {
    api.notify("Hello World");
  };
  // BOLT_HYBRID_START
  const hybridTest = async () => {
    const { exec, execSync } = await hybridPlugin();

    // execSync() will lock up the plugin UI while running
    let execSyncRes = execSync("echo done");
    console.log(`execSyncRes = `, execSyncRes);
    api.notify(`execSyncRes = ${execSyncRes}`);

    // exec() will not lock up the plugin UI or the app
    exec("sleep 5 && echo done")
      .then((execRes) => {
        console.log(`execRes = `, execRes);
        api.notify(`execRes = ${execRes}`);
      })
      .catch(console.error);
  };

  // BOLT_HYBRID_END
  // BOLT_SAMPLECODE_END
  return (
    <>
      {!webviewUI ? (
        <main>
          {/* BOLT_SAMPLECODE_START */}
          <div>
            <img className="logo-lg" src={boltUxpLogo} alt="" />
          </div>
          <div className="stack-icons">
            <img src={viteLogo} className="logo" alt="" />
            <span> + </span>
            <img src={reactLogo} className="logo" alt="" />
            <span> + </span>
            <img src={tsLogo} className="logo" alt="" />
            <span> + </span>
            <img src={sassLogo} className="logo" alt="" />
          </div>
          <div className="button-group">
            <button onClick={increment}>count is {count}</button>
            <button onClick={simpleAlert}>Alert</button>
            {/* BOLT_HYBRID_START */}
            <button onClick={hybridTest}>Hybrid</button>
            {/* BOLT_HYBRID_END */}
          </div>
          <div className="stack-colors">
            <div
              style={{ backgroundColor: "var(--uxp-host-background-color)" }}
            ></div>
            <div
              style={{ backgroundColor: "var(--uxp-host-text-color)" }}
            ></div>
            <div
              style={{ backgroundColor: "var(--uxp-host-border-color)" }}
            ></div>
            <div
              style={{ backgroundColor: "var(--uxp-host-link-text-color)" }}
            ></div>
            <div
              style={{
                backgroundColor:
                  "var(--uxp-host-widget-hover-background-color)",
              }}
            ></div>
            <div
              style={{
                backgroundColor: "var(--uxp-host-widget-hover-text-color)",
              }}
            ></div>
            <div
              style={{
                backgroundColor: "var(--uxp-host-widget-hover-border-color)",
              }}
            ></div>
            <div
              style={{
                backgroundColor: "var(--uxp-host-text-color-secondary)",
              }}
            ></div>
            <div
              style={{
                backgroundColor: "var(--uxp-host-link-hover-text-color)",
              }}
            ></div>
            <div
              style={{ backgroundColor: "var(--uxp-host-label-text-color)" }}
            ></div>
          </div>
          <div>
            <p>
              Edit <span className="code">main.tsx</span> and save to test HMR
              updates.
            </p>
          </div>
          <div className="button-group">
            <a href="https://github.com/hyperbrew/bolt-uxp/">Bolt UXP Docs</a>
            <a href="https://svelte.dev">Svelte Docs</a>
            <a href="https://vitejs.dev/">Vite Docs</a>
          </div>
          {/* BOLT_SAMPLECODE_END */}
        </main>
      ) : (
        <></>
      )}

      {/* BOLT_SAMPLECODE_START */}
      {/* Example of a secondary panel entrypoint 
      <uxp-panel panelid={`${id}.settings`}>
        <h1>Settings Panel</h1>
        <p>count is: {count}</p>
      </uxp-panel>
      */}
      {/* BOLT_SAMPLECODE_END */}
    </>
  );
};
