import crypto from "crypto";

interface GigaChatTokenCache {
  accessToken: string;
  expiresAt: number;
}

const globalGiga = globalThis as unknown as {
  gigaTokenCache?: GigaChatTokenCache;
};

export async function getGigaChatAccessToken(): Promise<string | null> {
  const authKey = process.env.GIGACHAT_AUTH_KEY;
  if (!authKey) return null;

  const scope = process.env.GIGACHAT_SCOPE || "GIGACHAT_API_PERS";
  const now = Date.now();

  if (
    globalGiga.gigaTokenCache &&
    globalGiga.gigaTokenCache.expiresAt > now + 90_000
  ) {
    return globalGiga.gigaTokenCache.accessToken;
  }

  const rqUid = crypto.randomUUID();
  const body = new URLSearchParams({ scope });

  try {
    const res = await fetch("https://ngw.devices.sberbank.ru:9443/api/v2/oauth", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
        RqUID: rqUid,
        Authorization: `Basic ${authKey}`,
      },
      body: body.toString(),
    });

    if (!res.ok) {
      console.error("GigaChat OAuth error:", res.status, await res.text());
      return null;
    }

    const data = (await res.json()) as {
      access_token: string;
      expires_at: number;
    };

    globalGiga.gigaTokenCache = {
      accessToken: data.access_token,
      expiresAt: data.expires_at || now + 25 * 60_000,
    };

    return data.access_token;
  } catch (e) {
    console.error("GigaChat OAuth network error:", e);
    return null;
  }
}

export function extractJsonObject<T>(rawText: string): T | null {
  try {
    const cleaned = rawText.replace(/```json|```/gi, "").trim();
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
      return null;
    }
    const jsonSlice = cleaned.slice(firstBrace, lastBrace + 1);
    return JSON.parse(jsonSlice) as T;
  } catch (e) {
    console.error("JSON parse error from GigaChat:", e);
    return null;
  }
}

export async function askGigaChatJson<T>(
  systemPrompt: string,
  userPrompt: string,
  timeoutMs = 45000,
  maxTokens = 6000
): Promise<T | null> {
  const token = await getGigaChatAccessToken();
  if (!token) return null;

  const model = process.env.GIGACHAT_MODEL || "GigaChat";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch("https://gigachat.devices.sberbank.ru/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.25,
        max_tokens: maxTokens,
      }),
      signal: controller.signal,
    });

    clearTimeout(timer);

    if (!res.ok) {
      console.error("GigaChat completion error:", res.status, await res.text());
      return null;
    }

    const data = await res.json();
    const content: string = data.choices?.[0]?.message?.content || "";
    return extractJsonObject<T>(content);
  } catch (err) {
    clearTimeout(timer);
    console.error("GigaChat request failed:", err);
    return null;
  }
}

