import React, { useState, useEffect } from "react";

const ScientificCalculator = () => {
  const [display, setDisplay] = useState("");

  // Append values to display
  const append = (value) => {
    setDisplay((prev) => prev + value);
  };

  // Clear display
  const clearDisplay = () => {
    setDisplay("");
  };

  // Delete last character
  const deleteLast = () => {
    setDisplay((prev) => prev.slice(0, -1));
  };

  // Calculate result
  const calculate = () => {
    try {
      const result = eval(display);
      setDisplay(String(result));
    } catch (error) {
      setDisplay("Error");
    }
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      const allowedKeys = "0123456789+-*/().%";

      if (allowedKeys.includes(e.key)) {
        append(e.key);
      }

      if (e.key === "Enter") {
        e.preventDefault();
        calculate();
      }

      if (e.key === "Backspace") {
        deleteLast();
      }

      if (e.key === "Escape") {
        clearDisplay();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [display]);

  return (
    <div style={styles.body}>
      <div style={styles.calculator}>
        <input
          type="text"
          value={display}
          readOnly
          style={styles.display}
        />

        <div style={styles.buttons}>
          {/* Row 1 */}
          <button style={{ ...styles.button, ...styles.clear }} onClick={clearDisplay}>
            AC
          </button>

          <button style={styles.button} onClick={deleteLast}>
            DEL
          </button>

          <button style={styles.button} onClick={() => append("%")}>
            %
          </button>

          <button style={{ ...styles.button, ...styles.operator }} onClick={() => append("/")}>
            ÷
          </button>

          <button style={{ ...styles.button, ...styles.operator }} onClick={() => append("*")}>
            ×
          </button>

          {/* Row 2 */}
          <button style={styles.button} onClick={() => append("7")}>7</button>
          <button style={styles.button} onClick={() => append("8")}>8</button>
          <button style={styles.button} onClick={() => append("9")}>9</button>

          <button style={{ ...styles.button, ...styles.operator }} onClick={() => append("-")}>
            −
          </button>

          <button style={styles.button} onClick={() => append("Math.sqrt(")}>
            √
          </button>

          {/* Row 3 */}
          <button style={styles.button} onClick={() => append("4")}>4</button>
          <button style={styles.button} onClick={() => append("5")}>5</button>
          <button style={styles.button} onClick={() => append("6")}>6</button>

          <button style={{ ...styles.button, ...styles.operator }} onClick={() => append("+")}>
            +
          </button>

          <button style={styles.button} onClick={() => append("**")}>
            x²
          </button>

          {/* Row 4 */}
          <button style={styles.button} onClick={() => append("1")}>1</button>
          <button style={styles.button} onClick={() => append("2")}>2</button>
          <button style={styles.button} onClick={() => append("3")}>3</button>

          <button style={styles.button} onClick={() => append(".")}>
            .
          </button>

          <button style={styles.button} onClick={() => append("Math.PI")}>
            π
          </button>

          {/* Row 5 */}
          <button style={styles.button} onClick={() => append("0")}>0</button>

          <button style={styles.button} onClick={() => append("(")}>
            (
          </button>

          <button style={styles.button} onClick={() => append(")")}>
            )
          </button>

          <button style={styles.button} onClick={() => append("Math.sin(")}>
            sin
          </button>

          <button style={styles.button} onClick={() => append("Math.cos(")}>
            cos
          </button>

          {/* Row 6 */}
          <button style={styles.button} onClick={() => append("Math.tan(")}>
            tan
          </button>

          <button style={styles.button} onClick={() => append("Math.log10(")}>
            log
          </button>

          <button style={styles.button} onClick={() => append("Math.log(")}>
            ln
          </button>

          <button style={styles.button} onClick={() => append("Math.pow(")}>
            pow
          </button>

          <button
            style={{ ...styles.button, ...styles.equal }}
            onClick={calculate}
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  body: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#111827",
    padding: "20px",
  },

  calculator: {
    width: "100%",
    maxWidth: "380px",
    background: "#1f2937",
    padding: "20px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
  },

  display: {
    width: "100%",
    height: "80px",
    background: "#0f172a",
    border: "none",
    borderRadius: "12px",
    marginBottom: "20px",
    padding: "15px",
    fontSize: "2rem",
    color: "#fff",
    textAlign: "right",
    outline: "none",
  },

  buttons: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: "12px",
  },

  button: {
    height: "60px",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    background: "#374151",
    color: "white",
    transition: "0.2s",
  },

  operator: {
    background: "#f59e0b",
  },

  equal: {
    background: "#10b981",
    gridColumn: "span 2",
  },

  clear: {
    background: "#ef4444",
  },
};

export default ScientificCalculator;