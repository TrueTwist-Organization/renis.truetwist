import React, { useEffect, useState } from "react";

const codeTemplates = [
  "import { useState, useEffect } from 'react';",
  "const [status, setStatus] = useState('idle');",
  "const api = axios.create({ baseURL: '/api' });",
  "app.use(express.json());",
  "app.use('/v1', apiRouter);",
  "const PORT = process.env.PORT || 8080;",
  "server.listen(PORT, () => console.log('OK'));",
  "const model = tf.sequential();",
  "model.add(tf.layers.dense({ units: 100 }));",
  "model.compile({ optimizer: 'sgd', loss: 'mse' });",
  "const scene = new THREE.Scene();",
  "const camera = new THREE.PerspectiveCamera(75);",
  "const mesh = new THREE.Mesh(geometry, material);",
  "scene.add(mesh);",
  "const gl = canvas.getContext('webgl2');",
  "shaderProgram = gl.createProgram();",
  "gl.attachShader(shaderProgram, vertShader);",
  "gl.linkProgram(shaderProgram);",
  "git commit -m 'build: optimization pass'",
  "npm run build --workspace=core",
  "webpack --config webpack.prod.js",
  "docker build -t truetwist-service .",
  "kubectl apply -f deployment.yaml",
  "kubectl rollout status deployment/api",
  "Database cluster synchronization [SUCCESS]",
  "Connecting socket server protocol @ port 5050",
  "Encrypting payload payload_data using SHA-256",
  "Compiling tailwind.css utilities...",
  "Bundling assets for production build...",
  "Static site generation completed in 410ms",
  "const hash = crypto.createHash('sha256').digest('hex');",
  "export default function App() {",
  "const theme = useTheme();",
  "const classes = useStyles(theme);",
  "const dispatch = useDispatch();",
  "dispatch({ type: 'LOAD_SYSTEM_DATA' });",
  "res.status(200).send({ success: true });",
  "const client = new Client({ connectionString });",
  "await client.connect();",
  "const res = await client.query('SELECT * FROM users');",
  "class NeuralNetwork extends nn.Module {",
  "def __init__(self): super(NeuralNetwork, self).__init__()",
  "self.conv1 = nn.Conv2d(1, 32, 3, 1)",
  "def forward(self, x): return x",
  "optimizer = optim.Adadelta(model.parameters(), lr=1.0)",
  "scheduler = StepLR(optimizer, step_size=1, gamma=0.7)",
  "for epoch in range(1, epochs + 1): train(model, device)",
  "loss.backward(); optimizer.step()",
  "logger.info('API call received at endpoint /health')",
  "warning: Deprecated API usage in module node-sass",
  "Resolved dependencies successfully [184 packages]",
  "Extracting node_modules/react-dom/index.js",
  "Transforming ES6 class fields helper syntax",
  "Warming up neural core layer weights...",
  "Loaded dataset tensor representation [1000, 28, 28]"
];

function ScrollingCode({ color }) {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const initial = [];
    for (let i = 0; i < 35; i++) {
      initial.push(codeTemplates[Math.floor(Math.random() * codeTemplates.length)]);
    }
    setLines(initial);

    const interval = setInterval(() => {
      const newLine = codeTemplates[Math.floor(Math.random() * codeTemplates.length)];
      setLines((prev) => {
        const next = [...prev.slice(1), newLine];
        return next;
      });
    }, 110); // Auto-scroll every 110ms

    return () => clearInterval(interval);
  }, []);

  return (
    <pre className="font-mono text-[9px] sm:text-[11px] leading-relaxed text-center whitespace-pre select-none pointer-events-none" style={{ color }}>
      {lines.join("\n")}
    </pre>
  );
}

export function ParticleTextEffect({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const handleComplete = () => {
    setIsFading(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 800);
  };

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 0.005;
      if (currentProgress >= 1) {
        setProgress(1);
        clearInterval(interval);
        setTimeout(() => {
          handleComplete();
        }, 400);
      } else {
        setProgress(currentProgress);
      }
    }, 16);

    return () => clearInterval(interval);
  }, []);

  let statusText = "[BOOT] npm run start:production";
  if (progress > 0.15) statusText = "[SYSTEM] Connecting database cluster @ node-us-east-1";
  if (progress > 0.3) statusText = "[BUILD] Compiling CSS Modules & Tailwind utilities";
  if (progress > 0.45) statusText = "[SERVICE] Hydrating React DOM & state providers";
  if (progress > 0.6) statusText = "[AI] Warming up neural network engine weights";
  if (progress > 0.75) statusText = "[SECURITY] Verifying SSL handshake & auth tokens";
  if (progress > 0.9) statusText = "[READY] Optimizing WebGL viewport rendering...";
  if (progress >= 1.0) statusText = "[ONLINE] System core running. Welcome to True Twist.";

  return (
    <div
      className={`fixed inset-0 z-[9999] preloader-container flex flex-col items-center justify-center ${
        isFading ? "fade-zoom-blur pointer-events-none" : ""
      }`}
    >
      <style>{`
        .preloader-container {
          background: #050510;
          color: #ffffff;
          transform-origin: center center;
          font-family: 'Outfit', sans-serif;
        }

        .preloader-container::after {
          content: " ";
          display: block;
          position: absolute;
          top: 0; left: 0; bottom: 0; right: 0;
          background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.22) 50%), 
                      linear-gradient(90deg, rgba(255, 0, 0, 0.04), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.04));
          z-index: 9999;
          background-size: 100% 3px, 3px 100%;
          pointer-events: none;
        }

        .fade-zoom-blur {
          animation: zoomBlurFadeOut 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }

        @keyframes zoomBlurFadeOut {
          0% {
            transform: scale(1);
            filter: blur(0px);
            opacity: 1;
          }
          100% {
            transform: scale(1.08);
            filter: blur(15px);
            opacity: 0;
          }
        }

        .code-bg-container {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
          mask-image: radial-gradient(circle, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.05) 75%);
          -webkit-mask-image: radial-gradient(circle, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.05) 75%);
          opacity: 0.9;
        }

        .glow-title {
          text-shadow: 0 0 15px rgba(167, 139, 250, 0.4), 0 0 35px rgba(129, 140, 248, 0.2);
          animation: titlePulse 3s ease-in-out infinite alternate;
        }

        @keyframes titlePulse {
          0% {
            text-shadow: 0 0 15px rgba(167, 139, 250, 0.35), 0 0 30px rgba(129, 140, 248, 0.15);
            letter-spacing: 0.08em;
          }
          100% {
            text-shadow: 0 0 25px rgba(167, 139, 250, 0.6), 0 0 50px rgba(129, 140, 248, 0.3);
            letter-spacing: 0.15em;
          }
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #818cf8, #a78bfa);
          border-radius: 9999px;
          box-shadow: 0 0 12px rgba(167, 139, 250, 0.6), inset 0 0 4px rgba(255, 255, 255, 0.4);
          position: relative;
        }

        .progress-bar-fill::after {
          content: '';
          position: absolute;
          top: 0; left: 0; bottom: 0; right: 0;
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.45) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          animation: progressScan 1.8s linear infinite;
          background-size: 60% 100%;
          background-repeat: no-repeat;
        }

        @keyframes progressScan {
          0% { background-position: -200% 0; }
          100% { background-position: 300% 0; }
        }
      `}</style>

      {/* Central Scrolling Code Background directly behind text */}
      <div className="code-bg-container">
        <ScrollingCode color="rgba(167, 139, 250, 0.14)" />
      </div>

      {/* Main content wrapper */}
      <div className="flex flex-col items-center text-center max-w-xl w-full px-6 relative z-10">
        
        {/* Cybernetic Circle Loader */}
        <div className="relative w-28 h-28 mb-10 flex items-center justify-center">
          <div className="absolute w-12 h-12 rounded-full bg-gradient-to-tr from-[#818cf8] to-[#a78bfa] opacity-15 blur-md animate-pulse" />
          <div className="absolute w-8 h-8 rounded-full bg-gradient-to-tr from-[#818cf8] to-[#a78bfa] shadow-[0_0_15px_rgba(167,139,250,0.6)] animate-pulse" />
          <div className="absolute w-24 h-24 rounded-full border-2 border-dashed border-[#a78bfa]/40 animate-[spin_12s_linear_infinite]" />
          <div className="absolute w-20 h-20 rounded-full border-2 border-transparent border-t-[#818cf8] border-b-[#818cf8] animate-[spin_2s_linear_infinite]" />
          <div className="absolute w-14 h-14 rounded-full border border-transparent border-l-[#a78bfa] border-r-[#a78bfa] animate-[spin_1.5s_linear_infinite_reverse]" />
        </div>

        {/* Brand Logo Text */}
        <h1 className="text-5xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] to-[#818cf8] mb-3 font-heading glow-title">
          TRUE TWIST
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#a0a0c0] mb-2 uppercase">
          DEVELOPMENT STUDIO
        </p>

        {/* Version */}
        <p className="text-[10px] sm:text-xs text-[#818cf8]/70 tracking-widest mb-10">
          Version 1.02
        </p>

        {/* Progress Bar Container */}
        <div className="w-full max-w-sm mb-6">
          {/* Progress Bar Track */}
          <div className="w-full h-[6px] bg-purple-500/10 rounded-full border border-purple-500/15 overflow-hidden mb-3 relative">
            <div 
              className="progress-bar-fill"
              style={{ width: `${progress * 100}%` }}
            />
          </div>

          {/* Percentage */}
          <p className="font-heading font-bold text-sm text-[#a78bfa] mb-4">
            {Math.round(progress * 100)}%
          </p>

          {/* IT Status Logs */}
          <p className="text-[10px] sm:text-xs text-[#a0a0c0]/70 font-mono h-4 overflow-hidden truncate">
            {statusText}
          </p>
        </div>
      </div>

      {/* Copyright Footer */}
      <div className="absolute bottom-8 left-0 right-0 text-center px-4">
        <p className="text-[10px] sm:text-xs text-[#a0a0c0]/40 tracking-wider">
          Copyright © 2026 True Twist Development Studio. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}
