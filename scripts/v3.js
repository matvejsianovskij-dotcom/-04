// =============================================
// NeuralEdge V3 — разбор скриншота графика
// =============================================
(function () {
    const MODEL_LABEL = "NeuralEdge V3";

    const T = {
        en: { label:"Chart screenshot", pick:"Upload a screenshot", hint:"Tap, drop or paste an image", change:"Change", reading:"Reading the candles", none:"No signal", notChart:"Candles not recognized", seen:"Seen on the chart", again:"New screenshot", reset:"Reset", obsTotal:"Candles recognized: {t}", obsLast:"Last {n}: {g} green, {r} red", up_r:"The last candles move steadily up.", down_r:"The last candles move steadily down.", none_r:"There is no steady direction.", risk:"Simple trend reading by candle colour. It is not AI and not a prediction. You can lose the whole stake.", eFile:"Could not open this image. Use PNG or JPG." },
        ru: { label:"Скриншот графика", pick:"Загрузить скриншот", hint:"Нажмите, перетащите или вставьте картинку", change:"Заменить", reading:"Читаю свечи", none:"Нет сигнала", notChart:"Свечи не распознаны", seen:"Что видно на графике", again:"Новый скриншот", reset:"Сброс", obsTotal:"Распознано свечей: {t}", obsLast:"Из последних {n}: зелёных {g}, красных {r}", up_r:"Последние свечи уверенно идут вверх.", down_r:"Последние свечи уверенно идут вниз.", none_r:"Ровного направления нет.", risk:"Простой разбор тренда по цвету свечей. Это не ИИ и не прогноз. Можно потерять всю ставку.", eFile:"Не удалось открыть картинку. Нужен PNG или JPG." },
        es: { label:"Captura del gráfico", pick:"Subir una captura", hint:"Toca, arrastra o pega una imagen", change:"Cambiar", reading:"Leyendo las velas", none:"Sin señal", notChart:"No se reconocen velas", seen:"Lo que se ve en el gráfico", again:"Nueva captura", reset:"Restablecer", obsTotal:"Velas reconocidas: {t}", obsLast:"Últimas {n}: {g} verdes, {r} rojas", up_r:"Las últimas velas suben de forma constante.", down_r:"Las últimas velas bajan de forma constante.", none_r:"No hay una dirección clara.", risk:"Lectura simple de la tendencia por el color de las velas. No es IA ni una predicción. Puedes perder todo lo apostado.", eFile:"No se pudo abrir la imagen. Usa PNG o JPG." },
        fr: { label:"Capture du graphique", pick:"Importer une capture", hint:"Touchez, déposez ou collez une image", change:"Changer", reading:"Lecture des bougies", none:"Aucun signal", notChart:"Bougies non reconnues", seen:"Visible sur le graphique", again:"Nouvelle capture", reset:"Réinitialiser", obsTotal:"Bougies reconnues : {t}", obsLast:"Sur les {n} dernières : {g} vertes, {r} rouges", up_r:"Les dernières bougies montent régulièrement.", down_r:"Les dernières bougies baissent régulièrement.", none_r:"Pas de direction régulière.", risk:"Lecture simple de la tendance par la couleur des bougies. Ce n’est ni une IA ni une prévision. Vous pouvez perdre toute la mise.", eFile:"Impossible d’ouvrir l’image. Utilisez PNG ou JPG." },
        ro: { label:"Captură de grafic", pick:"Încarcă o captură", hint:"Atinge, trage sau lipește o imagine", change:"Schimbă", reading:"Citesc lumânările", none:"Fără semnal", notChart:"Lumânări nerecunoscute", seen:"Ce se vede pe grafic", again:"Captură nouă", reset:"Resetează", obsTotal:"Lumânări recunoscute: {t}", obsLast:"Din ultimele {n}: {g} verzi, {r} roșii", up_r:"Ultimele lumânări urcă constant.", down_r:"Ultimele lumânări coboară constant.", none_r:"Nu există o direcție constantă.", risk:"Citire simplă a trendului după culoarea lumânărilor. Nu este IA și nici o predicție. Poți pierde toată miza.", eFile:"Imaginea nu s-a putut deschide. Folosește PNG sau JPG." },
        hi: { label:"चार्ट का स्क्रीनशॉट", pick:"स्क्रीनशॉट अपलोड करें", hint:"टैप करें, खींचें या चित्र पेस्ट करें", change:"बदलें", reading:"कैंडल पढ़ी जा रही हैं", none:"कोई सिग्नल नहीं", notChart:"कैंडल पहचानी नहीं गईं", seen:"चार्ट पर क्या दिखता है", again:"नया स्क्रीनशॉट", reset:"रीसेट", obsTotal:"पहचानी गई कैंडल: {t}", obsLast:"आख़िरी {n} में: {g} हरी, {r} लाल", up_r:"आख़िरी कैंडल लगातार ऊपर जा रही हैं।", down_r:"आख़िरी कैंडल लगातार नीचे जा रही हैं।", none_r:"कोई स्थिर दिशा नहीं है।", risk:"कैंडल के रंग से रुझान का सरल आकलन। यह AI या भविष्यवाणी नहीं है। आप पूरी राशि खो सकते हैं।", eFile:"चित्र नहीं खुला। PNG या JPG लें।" },
        ar: { label:"لقطة شاشة للرسم البياني", pick:"ارفع لقطة شاشة", hint:"انقر أو اسحب أو الصق صورة", change:"تغيير", reading:"جارٍ قراءة الشموع", none:"لا توجد إشارة", notChart:"لم يتم التعرف على الشموع", seen:"ما يظهر على الرسم", again:"لقطة جديدة", reset:"إعادة ضبط", obsTotal:"الشموع المتعرف عليها: {t}", obsLast:"من آخر {n}: ‏{g} خضراء و{r} حمراء", up_r:"الشموع الأخيرة تصعد بثبات.", down_r:"الشموع الأخيرة تهبط بثبات.", none_r:"لا يوجد اتجاه ثابت.", risk:"قراءة بسيطة للاتجاه من ألوان الشموع. ليست ذكاءً اصطناعيًا ولا توقعًا. قد تخسر المبلغ كله.", eFile:"تعذر فتح الصورة. استخدم PNG أو JPG." },
    };
    const tr = k => (T[document.documentElement.lang] || T.en)[k];
    const $ = id => document.getElementById(id);

    let shot = null;     // data URL (JPEG)
    let last = null;     // последний результат разбора
    let errorKey = "";
    let run = 0;         // отбрасываем ответы после сброса

    const drop = document.createElement("div");
    drop.className = "v3-field";
    drop.hidden = true;
    drop.innerHTML = `
      <span class="v3-label" data-v3="label"></span>
      <button type="button" class="v3-drop" id="v3Drop">
        <img id="v3Thumb" alt="" hidden>
        <span class="v3-empty">
          <img class="v3-logo" src="images/vip/Chart_perspective_matte_s%201.svg" alt="">
          <b data-v3="pick"></b><small data-v3="hint"></small>
        </span>
        <span class="v3-change" data-v3="change" hidden></span>
      </button>
      <input type="file" id="v3File" accept="image/*" hidden>
      <p class="v3-error" id="v3Error" role="alert"></p>`;
    $("getSignalBtn").before(drop);

    const panel = document.createElement("div");
    panel.id = "v3Panel";
    panel.hidden = true;
    panel.setAttribute("aria-live", "polite");
    document.querySelector(".signal-bottom").appendChild(panel);

    const active = () => state.model === MODEL_LABEL;
    const ready  = () => !!(state.time && shot);

    function texts() {
        document.querySelectorAll("[data-v3]").forEach(el => el.textContent = tr(el.dataset.v3));
        $("v3Error").textContent = errorKey ? tr(errorKey) : "";
        if (last) render();
    }
    function setError(key) { errorKey = key; texts(); }

    // Вызывается из checkReady()
    function sync() {
        const on = active();
        drop.hidden = !on;
        $("pairField").closest(".field-block").hidden = on;   // пару ИИ читает со скриншота
        document.body.classList.toggle("v3-on", on);
        if (!on) close();
    }

    function close() {
        run++;
        panel.hidden = true;
        panel.innerHTML = "";
        last = null;
        document.body.classList.remove("v3-open");
    }

    function clearShot() {
        shot = null;
        $("v3File").value = "";
        $("v3Thumb").hidden = true;
        $("v3Thumb").removeAttribute("src");
        drop.querySelector(".v3-empty").hidden = false;
        drop.querySelector(".v3-change").hidden = true;
        errorKey = "";
        texts();
    }

    // Уменьшаем картинку, чтобы разбор шёл быстро
    async function load(file) {
        if (!file) return;
        const url = URL.createObjectURL(file);
        try {
            const img = new Image();
            img.src = url;
            await img.decode();
            const k = Math.min(1, 1568 / Math.max(img.naturalWidth, img.naturalHeight));
            const c = document.createElement("canvas");
            c.width = Math.round(img.naturalWidth * k);
            c.height = Math.round(img.naturalHeight * k);
            const g = c.getContext("2d");
            g.fillStyle = "#000";
            g.fillRect(0, 0, c.width, c.height);
            g.drawImage(img, 0, 0, c.width, c.height);
            shot = c.toDataURL("image/png");
            $("v3Thumb").src = shot;
            $("v3Thumb").hidden = false;
            drop.querySelector(".v3-empty").hidden = true;
            drop.querySelector(".v3-change").hidden = false;
            errorKey = "";
        } catch (_) {
            errorKey = "eFile";
        } finally {
            URL.revokeObjectURL(url);
        }
        texts();
        checkReady();
    }

    function open() {
        const form = document.querySelector(".glass-card");
        document.body.style.setProperty("--raise", `${Math.ceil(form.getBoundingClientRect().height + 16)}px`);
        document.body.classList.add("analysis-open", "v3-open");
        $("sigResult").hidden = true;
        panel.hidden = false;
    }

    function back() {
        close();
        document.body.classList.remove("analysis-open");
        document.body.style.removeProperty("--raise");
        checkReady();
    }

    async function start() {
        if (!ready()) return;
        setError("");
        const id = ++run;
        last = null;
        open();
        panel.innerHTML = `<div class="v3-scan"><img src="${shot}" alt=""><i></i></div><p data-v3="reading"></p>`;
        texts();

        try {
            const img = $("v3Thumb");
            await img.decode();
            const data = window.V3Candles.read(img);
            await new Promise(done => setTimeout(done, 700)); // чтобы экран не мигнул
            if (id !== run) return;
            const secs = state.expirySeconds;
            const until = secs ? new Date(Date.now() + secs * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
            last = { ...data, expiry: state.time, until };
            render();
        } catch (_) {
            if (id !== run) return;
            back();
            setError("eFile");
        }
    }

    // Карточка результата
    function el(tag, cls, text) {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    }

    function render() {
        const r = last;
        const dir = r.signal;
        const box = el("div", "v3-result");

        // Та же карточка, что у V2, но значения взяты из ответа ИИ по скриншоту
        if (dir === "none") {
            box.append(el("div", "v3-none", r.recognized ? tr("none") : tr("notChart")));
        } else {
            const isBuy = dir === "up";
            const icon = el("div", "sig-dir-icon");
            icon.innerHTML = isBuy ? BUY_SVG : SELL_SVG; // наши константы из main.js
            box.append(icon, el("div", "rg2-ribbon " + (isBuy ? "buy" : "sell"), i18nFormatDirection(isBuy)));
        }
        if (r.recognized) {
            const list = el("div", "rg2-list");
            const row = (key, value) => {
                const n = el("div", "row");
                n.append(el("div", "k", t(key)), el("div", "v", value));
                list.append(n);
            };
            if (dir !== "none") row("k_strength", i18nFormatStrength(r.strength === "high" ? "High" : "Medium"));
            row("k_time", r.expiry);
            if (dir !== "none") row("k_valid", r.until);
            box.append(list, el("p", "v3-reason", tr(dir + "_r")));

            const fill = text => text.replace(/\{(\w)\}/g, (_, k) => ({ t: r.total, n: r.used, g: r.green, r: r.red })[k]);
            const ul = el("ul");
            ul.append(el("li", "", fill(tr("obsTotal"))), el("li", "", fill(tr("obsLast"))));
            box.append(el("h4", "", tr("seen")), ul);
        }
        box.append(el("p", "v3-risk", tr("risk")));

        const actions = el("div", "rg2-actions");
        const again = el("button", "rg2-btn", tr("again"));
        again.addEventListener("click", () => { back(); clearShot(); checkReady(); $("v3File").click(); });
        const reset = el("button", "rg2-btn ghost", tr("reset"));
        reset.addEventListener("click", () => $("sigReset").click());
        actions.append(again, reset);
        box.append(actions);

        panel.replaceChildren(box);
    }

    function reset() { close(); clearShot(); }

    $("v3Drop").addEventListener("click", () => $("v3File").click());
    $("v3File").addEventListener("change", e => load(e.target.files[0]));
    drop.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("is-over"); });
    drop.addEventListener("dragleave", () => drop.classList.remove("is-over"));
    drop.addEventListener("drop", e => { e.preventDefault(); drop.classList.remove("is-over"); load(e.dataTransfer.files[0]); });
    document.addEventListener("paste", e => {
        if (!active() || panel.hidden === false) return;
        const item = [...(e.clipboardData?.items || [])].find(i => i.type.startsWith("image/"));
        if (item) load(item.getAsFile());
    });
    $("modelField").addEventListener("change", () => {
        if (!active()) return;
        // старый результат V1/V2 не должен всплывать в режиме V3
        try { localStorage.removeItem(RESULT_KEY); } catch (_) {}
        $("sigResult").hidden = true;
        document.body.classList.remove("analysis-open");
        document.body.style.removeProperty("--raise");
    });
    new MutationObserver(texts).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    window.V3 = { active, ready, start, reset, sync };
    texts();
    checkReady();
})();
