import { useState, useEffect } from "react";
import styles from "./YesNoApi.module.css";
import axios from "axios";
export function YesNoApi() {
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");

  //aca se ejecuta el sonifo
  const playSound = () => {
    const audio = new Audio("/ghost-whisper.mp3");
    audio.volume = 1; // subir o bajar el volumen
    audio.play().catch(e => console.error("Error al reproducir sonido:", e));
  };

  const validateQuestion = (text) => {
    const trimmed = text.trim();
    const endsWithQuestionMark = trimmed.endsWith("?");
    const hasBothMarks = trimmed.includes("¿") && trimmed.includes("?");
  
    // Quitar signos y comprobar si queda texto real
    const content = trimmed
      .replace(/^¿/, "")  // quita ¿ inicial si existe
      .replace(/\?$/, "") // quita ? final
      .trim();
  
    const hasTextBetween = content.length > 0;
  
    return (endsWithQuestionMark || hasBothMarks) && hasTextBetween;
  };

  const fetchYesNo = async () => {
    if (!validateQuestion(question)) {
      setError("⚠️ ¡La pregunta debe terminar con '?' o usar signos de interrogación (¿?)!");
      return;
    }

    playSound();
    setError("");
    setLoading(true);
    try {
      const { data } = await axios.get("https://yesno.wtf/api");
      setAnswer(data);
      setQuestion(""); 
    } catch (err) {
      console.error(err);
      setError("🔮 Los espíritus no responden... Intenta más tarde.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>CONSULTA AL MÁS ALLÁ</h1>
      
      <div className={styles.ouijaBoard}>
        <input
          type="text"
          className={styles.input}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ej: ¿Volveré a ver a mi ex? o Tengo un fantasma en casa?"
        />
        
        {error && <p className={styles.error}>{error}</p>}
        
        <button 
          onClick={fetchYesNo} 
          className={loading ? styles.buttonLoading : styles.button}
          disabled={loading}
        >
          {loading ? "🔄 Invocando..." : "✨ Preguntar"}
        </button>
      </div>

      {answer && (
        <div className={styles.answer}>
          <p className={styles.answerText}>
            <span className={styles.ghost}>👻</span> 
            Los espíritus dicen: <strong>{answer.answer.toUpperCase()}</strong>
          </p>
          <img 
            src={answer.image} 
            alt={answer.answer} 
            className={styles.image}
          />
          <p className={styles.note}>* La Ouija nunca miente *</p>
        </div>
      )}
    </div>
  );
}