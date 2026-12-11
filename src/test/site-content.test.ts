import { describe, expect, it } from "vitest";
import { plans } from "@/lib/plans";
import { getEbookAction } from "@/lib/ebook-action";

const whatsapp = "https://wa.me/message/CO34TPM7J6K6H1";

describe("Oferta atual da Teacher", () => {
  it("oferece um único plano de aulas", () => {
    expect(plans).toHaveLength(1);
  });

  it("cobra o valor normal de R$ 287,00 por mês", () => {
    expect(plans[0]?.price).toBe("R$ 287,00");
  });

  it("inclui 1 aula ao vivo, 1 gravada, conversação após o 3º mês e mínimo de 4 alunos", () => {
    expect(plans[0]?.weeklyLiveClasses).toBe(1);
    expect(plans[0]?.weeklyRecordedClasses).toBe(1);
    expect(plans[0]?.conversationClassesFromMonth).toBe(3);
    expect(plans[0]?.minStudents).toBe(4);
  });
});

describe("Oferta dos e-books", () => {
  it("entrega o arquivo quando o e-book é gratuito", () => {
    const action = getEbookAction({ is_free: true, file_url: "/ebook.pdf", checkout_url: "" }, whatsapp);
    expect(action).toEqual({ href: "/ebook.pdf", label: "Baixar grátis", download: true });
  });

  it("usa o checkout externo quando o e-book é pago", () => {
    const action = getEbookAction({ is_free: false, file_url: "", checkout_url: "https://pay.example/ebook" }, whatsapp);
    expect(action.href).toBe("https://pay.example/ebook");
    expect(action.download).toBe(false);
  });

  it("leva ao WhatsApp quando ainda não existe checkout", () => {
    const action = getEbookAction({ is_free: false, file_url: "", checkout_url: "" }, whatsapp);
    expect(action.href).toBe(whatsapp);
  });
});
