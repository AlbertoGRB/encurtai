import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "@/components/site-footer";

describe("SiteFooter", () => {
  const html = renderToStaticMarkup(createElement(SiteFooter));

  it("usa o elemento footer", () => {
    expect(html.startsWith("<footer")).toBe(true);
  });

  it("mostra o texto do autor", () => {
    const text = html.replace(/<[^>]+>/g, "");
    expect(text).toBe(
      "Feito por Alberto Gabriel · Código no GitHub · IA Explicada no Instagram",
    );
  });

  it("aponta cada link para o endereço certo", () => {
    expect(html).toContain('href="https://github.com/AlbertoGRB"');
    expect(html).toContain('href="https://github.com/AlbertoGRB/encurtai"');
    expect(html).toContain(
      'href="https://www.instagram.com/iaexplicadaoficial/"',
    );
  });

  it("abre os links em outra aba com rel seguro", () => {
    expect(html.match(/target="_blank"/g)).toHaveLength(3);
    expect(html.match(/rel="noopener noreferrer"/g)).toHaveLength(3);
  });
});
