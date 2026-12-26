import React, { useRef, useState } from 'react';
import { CalculatorMonitor, Latex, CollapsibleSection, MathDisplay } from './shared';
import { InlineMath } from '../apps/MCLimitedF6/shared';
import HCFLCMNotes from '../apps/MCLimitedF6/notes/HCFLCMNotes';
export { CompoundInequalitiesNotes } from './F4CompoundInequalitiesNotes';

const QuadraticGraphReference = () => (
  <div className="bg-white rounded-lg p-3 border border-green-200 overflow-x-auto">
    <svg viewBox="0 0 900 330" className="w-full min-w-[680px]" role="img" aria-label="二次函數圖像：a 大於零和 a 小於零">
      <defs>
        <marker id="quadratic-axis-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="none" stroke="#64748b" strokeWidth="1.5" />
        </marker>
      </defs>

      <g transform="translate(0 0)">
        <text x="245" y="24" textAnchor="middle" fontSize="20" fontWeight="700" fill="#166534">a &gt; 0</text>
        <line x1="45" y1="190" x2="385" y2="190" stroke="#64748b" strokeWidth="2" markerEnd="url(#quadratic-axis-arrow)" />
        <line x1="170" y1="295" x2="170" y2="42" stroke="#64748b" strokeWidth="2" markerEnd="url(#quadratic-axis-arrow)" />
        <text x="395" y="196" fontSize="16" fill="#475569">x</text>
        <text x="178" y="38" fontSize="16" fill="#475569">y</text>
        <text x="176" y="184" fontSize="15" fill="#475569" fontStyle="italic">O</text>
        <path d="M70 72 Q245 428 420 72" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
        <circle cx="170" cy="217" r="4" fill="#16a34a" stroke="white" strokeWidth="1.5" />
        <line x1="122" y1="217" x2="166" y2="217" stroke="#475569" strokeWidth="1.5" markerEnd="url(#quadratic-axis-arrow)" />
        <line x1="245" y1="48" x2="245" y2="288" stroke="#94a3b8" strokeWidth="2" strokeDasharray="7 7" />
        <circle cx="245" cy="250" r="4" fill="#334155" />
        <line x1="122" y1="250" x2="240" y2="250" stroke="#475569" strokeWidth="1.5" markerEnd="url(#quadratic-axis-arrow)" />
        <text x="45" y="255" fontSize="15" fill="#475569">y 的極小值</text>
        <foreignObject x="260" y="250" width="185" height="52">
          <div xmlns="http://www.w3.org/1999/xhtml" style={{ color: '#475569', fontSize: '17px', whiteSpace: 'nowrap' }}>
            頂點 <math xmlns="http://www.w3.org/1998/Math/MathML" style={{ fontSize: '17px', verticalAlign: 'middle' }}>
              <mrow>
                <mo>(</mo><mo>−</mo><mfrac><mi>b</mi><mrow><mn>2</mn><mi>a</mi></mrow></mfrac>
                <mo>,</mo><mo>−</mo><mfrac><mrow><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></mrow><mrow><mn>4</mn><mi>a</mi></mrow></mfrac><mo>)</mo>
              </mrow>
            </math>
          </div>
        </foreignObject>
        <text x="80" y="222" fontSize="15" fill="#475569">(0, c)</text>
        <foreignObject x="145" y="300" width="200" height="28">
          <div xmlns="http://www.w3.org/1999/xhtml" style={{ color: '#475569', fontSize: '15px', whiteSpace: 'nowrap', textAlign: 'center' }}>
            對稱軸 <math xmlns="http://www.w3.org/1998/Math/MathML" style={{ fontSize: '15px', verticalAlign: 'middle' }}>
              <mrow><mi>x</mi><mo>=</mo><mo>−</mo><mfrac><mi>b</mi><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></mrow>
            </math>
          </div>
        </foreignObject>
        <text x="45" y="55" fontSize="15" fill="#475569" fontStyle="italic">y = ax² + bx + c</text>
      </g>

      <g transform="translate(450 0)">
        <text x="245" y="24" textAnchor="middle" fontSize="20" fontWeight="700" fill="#b91c1c">a &lt; 0</text>
        <line x1="45" y1="190" x2="385" y2="190" stroke="#64748b" strokeWidth="2" markerEnd="url(#quadratic-axis-arrow)" />
        <line x1="170" y1="295" x2="170" y2="42" stroke="#64748b" strokeWidth="2" markerEnd="url(#quadratic-axis-arrow)" />
        <text x="395" y="196" fontSize="16" fill="#475569">x</text>
        <text x="178" y="38" fontSize="16" fill="#475569">y</text>
        <text x="154" y="208" fontSize="15" fill="#475569" fontStyle="italic">O</text>
        <path d="M65 282 Q245 -142 425 282" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <circle cx="170" cy="109" r="4" fill="#dc2626" stroke="white" strokeWidth="1.5" />
        <line x1="122" y1="109" x2="166" y2="109" stroke="#475569" strokeWidth="1.5" markerEnd="url(#quadratic-axis-arrow)" />
        <line x1="245" y1="48" x2="245" y2="288" stroke="#94a3b8" strokeWidth="2" strokeDasharray="7 7" />
        <circle cx="245" cy="70" r="4" fill="#334155" />
        <line x1="122" y1="70" x2="240" y2="70" stroke="#475569" strokeWidth="1.5" markerEnd="url(#quadratic-axis-arrow)" />
        <text x="45" y="75" fontSize="15" fill="#475569">y 的極大值</text>
        <foreignObject x="260" y="32" width="185" height="52">
          <div xmlns="http://www.w3.org/1999/xhtml" style={{ color: '#475569', fontSize: '17px', whiteSpace: 'nowrap' }}>
            頂點 <math xmlns="http://www.w3.org/1998/Math/MathML" style={{ fontSize: '17px', verticalAlign: 'middle' }}>
              <mrow>
                <mo>(</mo><mo>−</mo><mfrac><mi>b</mi><mrow><mn>2</mn><mi>a</mi></mrow></mfrac>
                <mo>,</mo><mo>−</mo><mfrac><mrow><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></mrow><mrow><mn>4</mn><mi>a</mi></mrow></mfrac><mo>)</mo>
              </mrow>
            </math>
          </div>
        </foreignObject>
        <text x="80" y="114" fontSize="15" fill="#475569">(0, c)</text>
        <foreignObject x="145" y="300" width="200" height="28">
          <div xmlns="http://www.w3.org/1999/xhtml" style={{ color: '#475569', fontSize: '15px', whiteSpace: 'nowrap', textAlign: 'center' }}>
            對稱軸 <math xmlns="http://www.w3.org/1998/Math/MathML" style={{ fontSize: '15px', verticalAlign: 'middle' }}>
              <mrow><mi>x</mi><mo>=</mo><mo>−</mo><mfrac><mi>b</mi><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></mrow>
            </math>
          </div>
        </foreignObject>
        <text x="330" y="105" fontSize="15" fill="#475569" fontStyle="italic">y = ax² + bx + c</text>
      </g>
    </svg>
  </div>
);

// ========================================
// CH1 二次方程 (F4)
// ========================================
export const QuadraticEquationNotes = ({ activeSub }) => {
  const s1 = useRef(null), s2 = useRef(null), s3 = useRef(null), s4 = useRef(null), s5 = useRef(null), s6 = useRef(null), s7 = useRef(null);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-l-4 border-red-500">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">CH1 二次方程</h1>
        <p className="text-slate-600">掌握解二次方程的多種方法</p>
      </div>

      <CollapsibleSection id="general-form" title="一般式" num={1} color="red" activeSub={activeSub} sectionRef={s1}>
        <div className="space-y-4">
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <h3 className="font-bold text-red-800 mb-3 text-lg">一般式：<Latex math="ax^2 + bx + c = \textcolor{red}{\underline{0}}" />，<Latex math="\textcolor{red}{a > 0}" /></h3>
            <p className="text-green-600 text-sm mb-3"><Latex math="x^2" /> → x → 沒x &nbsp;&nbsp;&nbsp; ↙ 必定=0</p>
            <div className="bg-white rounded-lg p-3 mb-3">
              <p className="text-red-600 font-bold mb-2">- 只有 <Latex math="a > 0" /> 才能使用計算機 <span className="px-2 py-1 bg-orange-500 text-white rounded text-xs font-bold">FMLA</span> <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">01</span></p>
              <p className="text-red-600">∴ 需要以一般式去得出 a / b / c 值去作計算</p>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-bold text-slate-800 mb-3">變換為一般式</h3>
            <div className="bg-white rounded-lg p-3">
              <p className="text-sm text-green-700 mb-2">題目：</p>
              <div className="text-blue-700">
                <Latex math="\begin{aligned} −x &= 5 + 2x^2 \\\\[-6px] 0 &= 5 + 2x^2 + x \\\\[-6px] 5 + 2x^2 + x &= 0 \\\\[-6px] 2x^2 + x + 5 &= 0 \end{aligned}" block />
              </div>
              <div className="mt-3 p-2 bg-red-50 rounded text-sm text-red-600">
                <p className="font-bold">← 合格的一般式：</p>
                <p>① <Latex math="x^2 \to x \to" /> 沒x順序</p>
                <p>② 右邊=0</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-800 mb-3">📱 使用計算機 FMLA 01</h3>
            <div className="bg-white rounded-lg p-3 mb-3">
              <p className="text-blue-600 mb-2">例：<Latex math="x^2 + 4x + 3 = 0" /></p>
              <div className="space-y-2">
                <p className="text-green-700"><span className="font-bold">Step 1:</span> 辨認 <Latex math="a,b,c" /> &nbsp;&nbsp; <span className="text-blue-600"><Latex math="a=1,\ b=4,\ c=3" /></span></p>
                <p className="text-green-700"><span className="font-bold">Step 2:</span> 按 <span className="px-2 py-1 bg-orange-500 text-white rounded text-xs font-bold">FMLA</span> <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">01</span></p>
                <div className="ml-4">
                  <div className="calculator-lcd-answer translate-x-16">
                    <span className="calculator-lcd-answer-label">Formula No?</span>
                    <p className="calculator-lcd-number">-01-</p>
                  </div>
                </div>
                <p className="text-green-700"><span className="font-bold">Step 3:</span> 輸入 a, b, c 的數值</p>
                <div className="ml-4 text-sm space-y-1">
                  <div className="flex flex-wrap items-start gap-3">
                    <div className="space-y-1">
                      <div><span className="inline-block w-6 h-6 rounded-full border-2 border-green-600 text-center text-xs leading-5">1</span> 見到 <span className="text-green-700 font-bold">a?</span> 輸入 <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">1</span> <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">EXE</span></div>
                      <div><span className="inline-block w-6 h-6 rounded-full border-2 border-purple-600 text-center text-xs leading-5">2</span> 見到 <span className="text-purple-700 font-bold">b?</span> 輸入 <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">4</span> <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">EXE</span></div>
                      <div><span className="inline-block w-6 h-6 rounded-full border-2 border-blue-600 text-center text-xs leading-5">3</span> 見到 <span className="text-blue-700 font-bold">c?</span> 輸入 <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">3</span> <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">EXE</span></div>
                    </div>
                    <div className="calculator-lcd-answer m-0 -ml-16">
                      <span className="calculator-lcd-answer-label" style={{ top: '22px' }}>a?</span>
                      <p className="calculator-lcd-number">1</p>
                    </div>
                  </div>
                </div>
                <p className="text-green-700"><span className="font-bold">Step 4:</span> 出答案 (2個!)</p>
                <div className="ml-4 space-y-2">
                  <div className="print-quadratic-answer-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="font-bold text-center mb-2 text-base">答案 1</p>
                      <div className="calculator-lcd-answer">
                        <span className="calculator-lcd-answer-label">01:QuadEquation</span>
                        <span className="calculator-lcd-answer-prefix">x=</span>
                        <p className="calculator-lcd-number">-1</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="font-bold text-center mb-2 text-base">答案 2</p>
                      <div className="calculator-lcd-answer">
                        <span className="calculator-lcd-answer-label">01:QuadEquation</span>
                        <span className="calculator-lcd-answer-prefix">x=</span>
                        <p className="calculator-lcd-number">-3</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-green-700 text-sm">按 <span className="bg-gray-900 text-white text-xs font-mono px-2 py-0.5 rounded">EXE</span> 去第二個 x 的答案</p>
                </div>
                <p className="text-red-600 font-bold"><Latex math="x=-1\text{ 或 }-3" /></p>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="quad-formula" title="二次公式" num={2} color="green" activeSub={activeSub} sectionRef={s2}>
        <div className="space-y-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-800 mb-3 text-lg">二次公式</h3>
            <div className="text-center my-4">
              <Latex math="x = \frac{−b \pm \sqrt{b^2−4ac}}{2a}" block />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-green-700 mb-2">題目：解 <Latex math="x^2 + 2x = 2" /> <span className="text-red-500">(以根式表示答案)</span></p>
            <div>
              <div className="flex items-start gap-2 mb-2">
                <Latex math="x^2 + 2x − 2 = 0" />
                <span className="text-red-500 text-sm">← 變做一般式，解讀 a/b/c = ?</span>
              </div>
              <p className="text-green-600 mb-2"><Latex math="a=1, \quad b=2, \quad c=−2" /></p>
              <div className="text-blue-700">
                <Latex math="\begin{aligned} x &= \frac{−2 \pm \sqrt{2^2−4(1)(−2)}}{2(1)} \\\\[-6px] &= \frac{−2 \pm \sqrt{12}}{2} \quad \textcolor{red}{\text{← 此步已有分，仍可化簡}} \\\\[-6px] &= \frac{−2}{2} \pm \frac{\sqrt{12}}{2} \\\\[-6px] &= −1 \pm \frac{2\sqrt{3}}{2} \quad \textcolor{red}{\text{（因為 }\sqrt{12}=2\sqrt{3}\text{）}} \\\\[-6px] &= −1 \pm \sqrt{3} \quad \textcolor{red}{\text{← 標準答案}} \end{aligned}" block />
              </div>
            </div>
          </div>

          <div className="bg-red-50 rounded-lg p-3 border border-red-200">
            <p className="font-bold"><span className="text-red-600">二重根</span><span className="text-black"> → 兩個重複的根</span></p>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="square-root" title="取平方根法" num={3} color="blue" activeSub={activeSub} sectionRef={s3}>
        <div className="space-y-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-bold text-blue-800 mb-3">📝 核心概念</h3>
            <p className="text-slate-700 mb-2">- 二次方程最多可以有 2 個根/解 <span className="text-blue-600">(x答案)</span></p>
            <div className="bg-red-50 p-3 rounded my-3">
              <p className="text-black font-bold"><span className="text-black">解決方程的次序：</span><span className="text-red-600">先 + - , 後 × ÷ , 最後拆括號</span></p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-green-700 mb-2">題目：</p>
            <div className="text-blue-700">
              <Latex math="\begin{aligned} 4(5m+3)^2 − 28 &= 0 \\\\[-6px] 4(5m+3)^2 &= 28 && \textcolor{green}{\text{← 處理 + − }}\textcolor{purple}{\text{(−28)}} \\\\[-6px] (5m+3)^2 &= 7 && \textcolor{green}{\text{← 處理 × ÷ }}\textcolor{purple}{\text{(28÷4=7)}} \\\\[-6px] 5m+3 &= \pm\sqrt{7} && \textcolor{green}{\text{← 取平方根法}} \\\\[-6px] 5m &= −3 \pm\sqrt{7} && \textcolor{green}{\text{← 先處理 + −}} \\\\[-6px] m &= \frac{−3 \pm \sqrt{7}}{5} && \textcolor{green}{\text{← 後處理 × ÷}} \end{aligned}" block />
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="calculator" title="計算機解未知數" num={4} color="orange" activeSub={activeSub} sectionRef={s4}>
        <div className="space-y-4">
          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <h3 className="font-bold text-orange-800 mb-3">📱 FMLA 01 步驟</h3>
            <div className="bg-white rounded-lg p-3 mb-3">
              <p className="text-red-600 font-bold mb-3">FMLA → 01 → a? b? c? → x₁=?, x₂=?</p>
            </div>
            <div className="bg-blue-50 p-3 rounded">
              <p className="text-blue-600 mb-2"><Latex math="x^2 − 4x + 4 = 0" /></p>
              <p className="text-black" style={{wordSpacing: '20px'}}>1 -4 4</p>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-800 mb-3">原本的話，需二次方程計算</h3>
            <div>
              <div className="text-blue-700">
                <Latex math="\begin{aligned} x &= \frac{−(−4) \pm \sqrt{(−4)^2−4(1)(4)}}{2(1)} && \textcolor{green}{\leftarrow \frac{−b \pm \sqrt{b^2−4ac}}{2a}} \\\\[-6px] &= \frac{4 \pm \sqrt{0}}{2} \\\\[-6px] &= \frac{4}{2} \\\\[-6px] &= 2 \end{aligned}" block />
              </div>
              <p className="text-blue-600 font-bold mt-2">答案： x = 2 (二重根)</p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-300 p-4 rounded-lg">
            <p className="font-bold text-amber-800">計算機提示</p>
            <p className="text-slate-700 mt-1">
              二次方程求根時，如計算機顯示 <span className="text-red-600 font-bold">Maths Error</span>，即表示方程沒有實根。
            </p>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="applications" title="二次方程應用題" num={5} color="purple" activeSub={activeSub} sectionRef={s5}>
        <div className="space-y-4">
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <h3 className="font-bold text-purple-800 mb-3">⚠️ 注意事項</h3>
            <ul className="space-y-3 text-slate-700">
              <li>
                <span className="text-black">- 留意一些限制，答案有機會</span>
                <span className="text-red-600 font-bold"> (捨去)</span>
              </li>
              <li className="ml-4">
                <p className="text-green-600 mb-1">e.g. x {"<"} 0 → 代表 x 不能是正數</p>
              </li>
              <li className="ml-4">
                <p className="text-green-600 mb-1">
                  有一些單位/性質 <span className="text-red-600 font-bold">必定為正數 / 0</span>
                </p>
                <p className="text-blue-600 text-sm">
                  (eg. 長度, 人數, 體積, 身高, 體重, 距離)
                </p>
              </li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-300 p-4 rounded-lg">
            <h3 className="font-bold text-amber-800 mb-2">💡 解題提示</h3>
            <ul className="text-sm text-slate-700 space-y-2 list-disc list-inside">
              <li>先列出方程式</li>
              <li>變換為一般式</li>
              <li>用計算機或公式求解</li>
              <li>檢查答案是否合理（考慮限制條件）</li>
              <li>捨去不合理的負數或零值（視情況而定）</li>
            </ul>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="number-systems" title="數系" num={6} color="teal" activeSub={activeSub} sectionRef={s6}>
        <div className="space-y-4">
          <div className="bg-teal-50 rounded-lg p-4 border border-teal-200">
            <h3 className="font-bold text-teal-800 mb-3">1. 數系分類</h3>
            <div className="space-y-4">
              <div className="bg-white p-3 rounded shadow-sm">
                <p className="font-bold text-slate-800">A. 整數 <span className="text-red-500 font-normal">→ 不是小數的數</span></p>
                <div className="mt-2 text-slate-700">
                  <p>e.g. <span className="text-green-600 font-bold border-b-2 border-green-400"> −3 , -1 </span> , <span className="text-green-600 font-bold border-b-2 border-green-400"> 1 , 3 </span></p>
                  <p className="text-xs text-green-600 mt-1">&nbsp;&nbsp;&nbsp;&nbsp; ↑負整數 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↑正整數</p>
                </div>
              </div>

              <div className="bg-white p-3 rounded shadow-sm">
                <p className="font-bold text-slate-800">B. 有理數 <span className="text-red-500 font-normal">→ 整數的分數 (分子/分母)</span></p>
                <div className="mt-2 text-slate-700 flex flex-wrap items-center gap-4">
                  <p>e.g. <Latex math="3, \frac{1}{3}, 0.8, \sqrt{4}, 0.\dot{3}" /></p>
                  <span className="text-green-600 font-bold bg-green-50 px-2 py-1 rounded">靚數字 / 有規律</span>
                  <div className="calculator-lcd-answer m-0 shrink-0">
                    <span className="calculator-lcd-answer-label">5÷11</span>
                    <p className="calculator-lcd-number">0.454545454</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-3 rounded shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="font-bold text-slate-800">C. 無理數 <span className="text-red-500 font-normal">→ 有理數的相反</span></p>
                  <span className="text-green-600 font-bold text-sm bg-green-50 px-2 py-1 rounded"> i 不是無理數</span>
                </div>
                <div className="mt-2 text-slate-700 flex flex-wrap items-center gap-4">
                  <p>e.g. <Latex math="\sqrt{2}, \sin 29^\circ, \pi" /></p>
                  <span className="text-red-600 font-bold bg-red-50 px-2 py-1 rounded">數字核突 / 無規律</span>
                  <div className="calculator-lcd-answer m-0 shrink-0">
                    <span className="calculator-lcd-answer-label">sin(1)</span>
                    <p className="calculator-lcd-number">0.017452406</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-3 rounded shadow-sm">
                <p className="font-bold text-slate-800">D. 實數 / 虛數</p>
                <ul className="mt-2 text-slate-700 list-disc list-inside">
                  <li><span className="font-bold">實數：</span>沒有 <Latex math="i" /> 的數，例如 <Latex math="3, -2, \frac{1}{2}, \sqrt{2}" /></li>
                  <li><span className="font-bold text-purple-600">虛數：</span>含有 <Latex math="i" /> 的數，例如 <Latex math="i, 2i, 1+3i" /></li>
                  <li><span className="font-bold text-purple-600">純虛數：</span>只有 <Latex math="i" /> 部分，沒有實數部分，例如 <Latex math="2i, -3i" /></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-bold text-blue-800 mb-3">2. 正整數/負整數在不等式的應用</h3>
            <p className="text-red-600 font-bold mb-3 bg-red-50 inline-block px-2 py-1 rounded">⚠️ 0 不是正數，也不是負數</p>
            
            <div className="print-number-system-grid grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-slate-700">
              <div className="bg-white p-3 rounded shadow-sm">
                <p>e.g. <Latex math="x < 4" /> 的<span className="font-bold text-blue-600">所有正整數</span>：<br/> <Latex math="1, 2, 3" /></p>
              </div>
              <div className="bg-white p-3 rounded shadow-sm">
                <p>e.g. <Latex math="x < 4" /> 的<span className="font-bold text-blue-600">最大整數</span>：<br/> <Latex math="3" /></p>
              </div>
              <div className="bg-white p-3 rounded shadow-sm">
                <p>e.g. <Latex math="x > −3.5" /> 的<span className="font-bold text-blue-600">所有負整數</span>：<br/> <Latex math="−3, −2, −1" /></p>
              </div>
              <div className="bg-white p-3 rounded shadow-sm">
                <p>e.g. <Latex math="x > −3.5" /> 的<span className="font-bold text-blue-600">最小整數</span>：<br/> <Latex math="−3" /></p>
              </div>
            </div>

            {/* 📐 數線與負數、非負數區間 */}
            <div className="bg-white border-2 border-slate-200 rounded-lg p-4 flex justify-center overflow-x-auto">
              <svg viewBox="0 0 400 120" className="w-full max-w-md mx-auto">
                {/* 負數區與非負數區背景 highlight */}
                <rect x="45" y="70" width="135" height="24" fill="#dcfce7" /> {/* 綠色 highlight for 負數區 (-4..0 前) */}
                <rect x="180" y="70" width="135" height="24" fill="#fef08a" /> {/* 黃色 highlight for 非負數區 (0..4) */}
                
                {/* 軸 */}
                <line x1="30" y1="60" x2="355" y2="60" stroke="#334155" strokeWidth="2" />
                <polyline points="347,54 355,60 347,66" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <text x="372" y="65" fontSize="16" fill="#334155" fontStyle="italic" fontWeight="bold" textAnchor="middle">x</text>
                
                {/* 刻度與數字 */}
                {[ -4, -3, -2, -1, 0, 1, 2, 3, 4 ].map((num, i) => (
                  <g key={num}>
                    <line x1={60 + i * 30} y1="54" x2={60 + i * 30} y2="66" stroke="#334155" strokeWidth="2" />
                    <text x={60 + i * 30} y="87" fontSize="14" fill={num < 0 ? "#16a34a" : "#ca8a04"} fontWeight="bold" textAnchor="middle">{num}</text>
                  </g>
                ))}

                {/* 區域文字標籤 */}
                <text x="112.5" y="113" fontSize="14" fill="#16a34a" fontWeight="bold" textAnchor="middle">負數區</text>
                <text x="247.5" y="113" fontSize="14" fill="#ca8a04" fontWeight="bold" textAnchor="middle">正數區</text>
                
                {/* 虛線分隔 (在 0 的位置, 即 x=180) */}
                <line x1="180" y1="35" x2="180" y2="115" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />

                {/* x > −3.5 範例箭頭 */}
                <line x1="75" y1="39" x2="75" y2="60" stroke="#3b82f6" strokeWidth="2" /> {/* 連接 -3.5 的向下實線 */}
                <circle cx="75" cy="35" r="4" fill="white" stroke="#3b82f6" strokeWidth="2" /> {/* -3.5 空心圓 */}
                <line x1="79" y1="35" x2="330" y2="35" stroke="#3b82f6" strokeWidth="2" />
                <polyline points="322,29 330,35 322,41" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                
                <text x="75" y="22" fontSize="13" fill="#3b82f6" fontWeight="bold" textAnchor="middle">−3.5</text>
              </svg>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <h3 className="font-bold text-amber-800 mb-3">3. 循環小數轉分數（計算機方法）</h3>
            <div className="bg-white rounded-lg p-3 mb-3">
              <p className="text-slate-700 mb-2">
                循環小數：小數部分有數字不斷重複。例如 <Latex math="0.\dot{8}=0.888\cdots" />。
              </p>
              <p className="text-red-600 font-bold mb-3">
                ⚠️ 不斷輸入重複的數字，直到 MON 移位。
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <div className="calculator-lcd-answer m-0">
                  <span className="calculator-lcd-answer-label">0.888888888888</span>
                  <p className="calculator-lcd-number">
                    <span>8</span><span className="calculator-lcd-fraction-symbol" aria-hidden="true">┘</span><span>9</span>
                  </p>
                </div>
                <span className="text-amber-700 font-bold">打完重複數字後按 <span className="bg-gray-900 text-white text-xs font-mono px-2 py-0.5 rounded">EXE</span>，再按 <span className="bg-gray-500 text-white text-xs font-mono px-2 py-0.5 rounded">a b/c</span> → 分數</span>
              </div>
            </div>

            <div className="space-y-3 text-slate-700">
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <p className="mb-1">e.g. <Latex math="0.1\dot{7}=0.177777\cdots" /></p>
                <p className="text-blue-700 font-bold"><Latex math="0.1\dot{7}=\frac{8}{45}" /></p>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <p className="mb-1">e.g. <Latex math="0.\dot{2}3\dot{4}=0.234234\cdots" /></p>
                <p className="text-blue-700 font-bold"><Latex math="0.\dot{2}3\dot{4}=\frac{26}{111}" /></p>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="complex-i" title="複數 i" num={7} color="indigo" activeSub={activeSub} sectionRef={s7}>
        <div className="space-y-4">
          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
            <h3 className="font-bold text-indigo-800 mb-3">i 的定義</h3>
            <div className="bg-white rounded-lg p-4 text-center">
              <Latex math="i = \sqrt{-1}, \qquad i^2 = -1" block />
            </div>
            <p className="text-slate-700 mt-3">因為實數沒有平方後等於 −1 的數，所以引入新的數 <Latex math="i" />。</p>
            <p className="text-red-600 font-bold mt-2">注意：<Latex math="\sqrt{-1}" /> 不是實數，但可以寫成 <Latex math="i" />。</p>
          </div>

          <div className="bg-white rounded-lg p-4 border border-indigo-200">
            <h3 className="font-bold text-indigo-800 mb-3">i 的次方循環</h3>
            <div className="print-complex-powers-grid grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border-2 border-indigo-500 rounded-lg bg-indigo-50 px-2">
                <p className="text-center text-indigo-700 font-bold text-sm mt-2">基本循環（重點）</p>
                <Latex math="\begin{aligned} i^1 &= i \\ i^2 &= -1 \\ i^3 &= i^2 \times i = -i \\ i^4 &= i^2 \times i^2 = 1 \end{aligned}" block />
              </div>
              <Latex math="\begin{aligned} i^5 &= i^4 \times i = i \\ i^6 &= i^4 \times i^2 = -1 \\ i^7 &= i^4 \times i^3 = -i \\ i^8 &= i^4 \times i^4 = 1 \end{aligned}" block />
            </div>
            <p className="text-green-700 font-bold text-center mt-2">之後每 4 個次方重複一次：<Latex math="i, -1, -i, 1" /></p>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <h3 className="font-bold text-purple-800 mb-3">複數的形式</h3>
            <p className="text-slate-700 mb-3">複數通常寫成： <Latex math="a + bi" inline /></p>
            <div className="print-complex-forms-grid grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-700">
              <p className="bg-white p-3 rounded"><span className="font-bold text-blue-600">實部：</span><Latex math="a" /></p>
              <p className="bg-white p-3 rounded"><span className="font-bold text-purple-600">虛部：</span><Latex math="b" />（<Latex math="i" /> 的係數）</p>
            </div>
            <div className="mt-3 space-y-1 text-slate-700">
              <p>e.g. <Latex math="5 - 3i" />：實部是 5，虛部是 −3</p>
              <p>e.g. <Latex math="8 + 7i" />：實部是 8，虛部是 7</p>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-bold text-blue-800 mb-3">複數運算</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-blue-700 text-center [&>span]:my-0">
              <Latex math="\begin{aligned} &\phantom{=} -4(5-3i) \\ &= -20 + 12i \end{aligned}" block />
              <Latex math="\begin{aligned} &\phantom{=} (2+2i) - (i-1) \\ &= 3 + i \end{aligned}" block />
              <Latex math="\begin{aligned} &\phantom{=} (2+i)(3-i) \\ &= 6 - 2i + 3i - i^2 \\ &= 7+i \end{aligned}" block />
            </div>
            <p className="text-red-600 font-bold mt-0">計算時分開處理實部和虛部，並記得 <Latex math="i^2=-1" />。</p>
          </div>

          {/* Section 1: Calculator */}
          <section className="bg-teal-50 rounded-xl p-5 border-2 border-teal-300">
            <h2 className="text-lg font-bold text-teal-800 mb-1">🧮 計算機神技 — Complex Mode</h2>
            <p className="text-sm text-teal-600 mb-4">見到 <em>i</em> 的題目，10秒用計算機搞掂！</p>

            <div className="space-y-3 mb-5">
              <div className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <span className="shrink-0 w-8 h-8 rounded-full bg-teal-500 text-white font-bold text-sm flex items-center justify-center">1</span>
                <div>
                  <p className="font-bold text-teal-800">開啟 Complex Mode</p>
                  <p className="text-sm text-slate-600 mt-0.5">按 <span className="font-mono bg-gray-300 text-gray-800 px-1.5 py-0.5 rounded text-xs font-bold">MODE</span> → 選 <span className="font-sans bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-bold">2 (CMPLX)</span></p>
                  <p className="text-xs text-slate-400 mt-1">⚠️ 每次計完記得 MODE → 1 返回一般模式</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <span className="shrink-0 w-8 h-8 rounded-full bg-teal-500 text-white font-bold text-sm flex items-center justify-center">2</span>
                <div>
                  <p className="font-bold text-teal-800">照題目直接輸入</p>
                  <p className="text-sm text-slate-600 mt-0.5">將算式輸入至計算機，<span className="text-purple-600"><InlineMath math="i" /></span> 按 <span className="font-mono bg-gray-900 text-white px-1.5 py-0.5 rounded text-xs font-bold">ENG</span>（即 <span className="text-purple-600"><InlineMath math="i" /></span> 鍵）</p>
                  <p className="text-xs text-slate-400 mt-1">無限制題目可先代入數值（例如 k = 10）</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <span className="shrink-0 w-8 h-8 rounded-full bg-teal-500 text-white font-bold text-sm flex items-center justify-center">3</span>
                <div>
                  <p className="font-bold text-teal-800">讀出答案</p>
                  <p className="text-xs text-slate-400 mt-0.5 mb-2">⚡ 系統預設先顯示<strong className="text-green-700">實部</strong>，直接按 EXE 即可</p>
                  <div className="flex gap-3 mt-1 flex-wrap">
                    <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                      <span className="font-mono bg-gray-900 text-white text-xs px-2 py-1 rounded font-bold">EXE</span>
                      <span className="text-sm font-semibold text-green-800">→ 出 <span className="underline">實部</span>（Real Part）</span>
                    </div>
                    <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                      <span className="font-mono bg-gray-300 text-yellow-700 text-xs px-2 py-1 rounded font-bold">SHIFT</span>
                      <span className="text-xs text-slate-400">+</span>
                      <span className="font-mono bg-gray-900 text-white text-xs px-2 py-1 rounded font-bold">EXE</span>
                      <span className="text-sm font-semibold text-blue-800">→ 出 <span className="underline">虛部</span>（Imag Part）</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Concept: a+bi form */}
            <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-200 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-indigo-500 text-white text-xs font-bold px-2 py-1 rounded">重要概念</span>
                <span className="text-sm font-bold text-indigo-800">DSE 所有含 <InlineMath math="i" /> 的混算，答案均以 <InlineMath math="a+bi" /> 形式表達</span>
              </div>
              <div className="grid md:grid-cols-2 gap-3 mt-3">
                <div className="bg-white rounded-lg px-4 py-3 border border-indigo-100">
                  <p className="text-xs text-indigo-500 font-bold mb-2">認識 a 與 b</p>
                  <div className="flex items-center gap-3 mb-1">
                    <InlineMath math="a + bi" />
                    <span className="text-xs text-slate-400">↑ 實部　↑ 虛部</span>
                  </div>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span className="bg-green-100 text-green-800 rounded px-2 py-0.5 font-bold">a = 實部</span>
                    <span className="bg-blue-100 text-blue-800 rounded px-2 py-0.5 font-bold">b = 虛部</span>
                  </div>
                </div>
                <div className="bg-white rounded-lg px-4 py-3 border border-indigo-100 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <InlineMath math="5 - 3i" />
                    <span className="text-slate-400">→</span>
                    <span className="bg-green-100 text-green-800 rounded px-2 py-0.5 text-xs">a = 5</span>
                    <span className="bg-blue-100 text-blue-800 rounded px-2 py-0.5 text-xs">b = −3</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <InlineMath math="8 + 7i" />
                    <span className="text-slate-400">→</span>
                    <span className="bg-green-100 text-green-800 rounded px-2 py-0.5 text-xs">a = 8</span>
                    <span className="bg-blue-100 text-blue-800 rounded px-2 py-0.5 text-xs">b = 7</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Warm-up exercises */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-gray-300 text-yellow-700 text-xs font-bold px-2 py-1 rounded">熱身練習</span>
                <span className="text-sm font-bold text-slate-700">用 Mode 2 計複數四則混算</span>
              </div>
              <p className="text-sm text-slate-500 mb-3">切換到 Mode 2 後，照樣輸入式子，計算機會自動以 <InlineMath math="a+bi" /> 形式顯示答案。</p>

              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3 border border-slate-200">
                  <p className="text-xs text-slate-400 font-bold mb-2">例 1</p>
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <InlineMath math="-4(5-3i)" />
                    <span className="text-slate-400">=</span>
                    <span className="font-sans bg-slate-100 px-2 py-0.5 rounded text-xs">-4 × (5 - 3 <span className="text-teal-700 font-bold">i</span>)</span>
                  </div>
                  <div className="mt-3 rounded-lg bg-slate-50 border border-slate-200 p-2">
                    <p className="text-xs text-slate-500 font-bold mb-2">MON 參照：按鍵後畫面</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <CalculatorMonitor expression="-4(5-3i)" result="−20" />
                      </div>
                      <div>
                        <CalculatorMonitor expression="-4(5-3i)" result="12" resultSuffix="i" />
                      </div>
                    </div>
                  </div>
                  <div className="mx-px grid grid-cols-1 sm:grid-cols-2 gap-2 px-2">
                    <div className="flex w-full items-center gap-1.5 bg-green-50 border border-green-200 rounded-lg px-3 py-1.5">
                      <span className="font-mono bg-gray-900 text-white text-xs px-1.5 py-0.5 rounded font-bold">EXE</span>
                      <span className="text-sm text-green-800">先出 <strong>−20</strong>（實部 a）</span>
                    </div>
                    <div className="flex w-full items-center gap-1.5 bg-blue-50 border border-blue-200 rounded-lg px-3 py-1.5">
                      <span className="font-mono bg-gray-300 text-yellow-700 text-xs px-1.5 py-0.5 rounded font-bold">SHIFT</span>
                      <span className="text-xs text-slate-400">+</span>
                      <span className="font-mono bg-gray-900 text-white text-xs px-1.5 py-0.5 rounded font-bold">EXE</span>
                      <span className="text-sm text-blue-800">後出 <strong>12</strong>（虛部 b）</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">∴ 答案為 <InlineMath math="-20+12i" /></p>
                </div>

                <div className="bg-white rounded-lg p-3 border border-slate-200">
                  <p className="text-xs text-slate-400 font-bold mb-2">例 2</p>
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <InlineMath math="\dfrac{4i^7}{i-1}" />
                    <span className="text-slate-400 text-xs mx-1">→ 輸入：</span>
                    <span className="font-sans bg-slate-100 px-2 py-0.5 rounded text-xs">4<span className="text-teal-700 font-bold">iiiiiii</span> ÷ ( <span className="text-teal-700 font-bold">i</span> - 1 )</span>
                  </div>
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded px-2 py-1 mb-2">⚠️ CASIO 50FH II 的 CMPLX Mode <strong>不支援 ^ 鍵</strong>！輸入 <InlineMath math="i^7" /> 時連按 <code><em>i</em><em>i</em><em>i</em><em>i</em><em>i</em><em>i</em><em>i</em></code>（有幾次方就連按幾次 <em>i</em> 鍵）</p>
                  <div className="mt-3 rounded-lg bg-slate-50 border border-slate-200 p-2">
                    <p className="text-xs text-slate-500 font-bold mb-2">MON 參照：按鍵後畫面</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <CalculatorMonitor expression="4iiiiiii ÷ (i-1)" result="−2" />
                      </div>
                      <div>
                        <CalculatorMonitor expression="4iiiiiii ÷ (i-1)" result="2" resultSuffix="i" />
                      </div>
                    </div>
                  </div>
                  <div className="mx-px grid grid-cols-1 sm:grid-cols-2 gap-2 px-2">
                    <div className="flex w-full items-center gap-1.5 bg-green-50 border border-green-200 rounded-lg px-3 py-1.5">
                      <span className="font-mono bg-gray-900 text-white text-xs px-1.5 py-0.5 rounded font-bold">EXE</span>
                      <span className="text-sm text-green-800">先出 <strong>-2</strong>（實部 a）</span>
                    </div>
                    <div className="flex w-full items-center gap-1.5 bg-blue-50 border border-blue-200 rounded-lg px-3 py-1.5">
                      <span className="font-mono bg-gray-300 text-yellow-700 text-xs px-1.5 py-0.5 rounded font-bold">SHIFT</span>
                      <span className="text-xs text-slate-400">+</span>
                      <span className="font-mono bg-gray-900 text-white text-xs px-1.5 py-0.5 rounded font-bold">EXE</span>
                      <span className="text-sm text-blue-800">後出 <strong>2</strong>（虛部 b）</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">∴ 答案為 <InlineMath math="-2+2i" /></p>
                </div>
              </div>
              <p className="text-xs text-teal-700 mt-3 bg-teal-50 rounded-lg px-3 py-2 border border-teal-100">💡 記住：<strong>EXE 先出實部（a）</strong>，<strong>SHIFT+EXE 後出虛部（b）</strong>，合起來就是 a+bi 的答案。</p>
            </div>

            {/* Example: 2023 DSE */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-teal-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded">例題</span>
                <span className="text-sm font-bold text-slate-700">2023 DSE Paper2 Q34</span>
              </div>
              <p className="text-sm mb-3 text-slate-700">若 <InlineMath math="k" /> 為一實數，則 <InlineMath math="\dfrac{i}{k-i}+\dfrac{2}{k+i}" /> 的實部為？</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 text-sm">
                {[
                  ['A', '\\dfrac{2k+1}{k^2-1}'],
                  ['B', '\\dfrac{2k-1}{k^2+1}'],
                  ['C', '\\dfrac{k+2}{k^2-1}'],
                  ['D', '\\dfrac{k-2}{k^2+1}'],
                ].map(([label, option]) => (
                  <div key={label} className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200">
                    <span className="font-bold text-slate-700">{label}.</span>
                    <InlineMath math={option} />
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 bg-amber-50 rounded-lg px-3 py-2">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-amber-400 text-white font-bold text-xs flex items-center justify-center">1</span>
                  <span className="text-amber-800 font-semibold">任意選取一個實數，例如代 <InlineMath math="k=10" /></span>
                </div>
                <div className="flex items-center gap-2 bg-teal-50 rounded-lg px-3 py-2">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-teal-500 text-white font-bold text-xs flex items-center justify-center">2</span>
                  <div>
                    <span className="text-teal-800 font-semibold">Cal 機輸入：</span>
                    <span className="font-sans bg-slate-100 text-slate-800 text-xs px-2 py-0.5 rounded ml-1">( i ÷ (10 - i) ) + ( 2 ÷ (10 + i) )</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-green-50 rounded-lg px-3 py-2">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-green-600 text-white font-bold text-xs flex items-center justify-center">3</span>
                  <span className="text-green-800">按 <span className="font-mono bg-gray-900 text-white text-xs px-2 py-0.5 rounded font-bold">EXE</span> → 實部 = <InlineMath math="\dfrac{19}{101}" /></span>
                </div>
                <div className="flex items-center gap-2 bg-blue-50 rounded-lg px-3 py-2">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-bold text-xs flex items-center justify-center">4</span>
                  <div className="text-blue-800">
                    <p>逐一代入 <InlineMath math="k=10" /> 作配對：</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 mt-1">
                      <span>A：<InlineMath math="\dfrac{2(10)+1}{10^2-1}=\dfrac{21}{99}=\dfrac{7}{33}" /></span>
                      <span>B：<InlineMath math="\dfrac{2(10)-1}{10^2+1}=\dfrac{19}{101}" /></span>
                      <span>C：<InlineMath math="\dfrac{10+2}{10^2-1}=\dfrac{12}{99}=\dfrac{4}{33}" /></span>
                      <span>D：<InlineMath math="\dfrac{10-2}{10^2+1}=\dfrac{8}{101}" /></span>
                    </div>
                    <p className="mt-1">原式實部為 <InlineMath math="\dfrac{19}{101}" />，所以選 <strong>B</strong>。</p>
                  </div>
                </div>
              </div>
              <div className="mt-3 bg-slate-50 rounded-lg p-3 text-xs text-slate-500 border border-slate-200">
                💡 代入數值後，逐一代入4個選項，哪個答案相符即是正確選項。若兩個選項相符，換另一個數值再試。
              </div>
            </div>
          </section>
        </div>
      </CollapsibleSection>
    </>
  );
};

// ========================================
// CH2 二次方程的根的性質 (F4)
// ========================================
export const NatureOfRootsNotes = ({ activeSub }) => {
  const s1 = useRef(null), s2 = useRef(null), s3 = useRef(null), s4 = useRef(null);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-l-4 border-blue-500">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">CH2 二次方程的根的性質</h1>
        <p className="text-slate-600">透過判別式 <Latex math="\Delta" /> 判斷根的數目與二次圖像關係</p>
      </div>

      <CollapsibleSection id="discriminant" title="判別式與根的數目" num={1} color="blue" activeSub={activeSub} sectionRef={s1}>
        <div className="space-y-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-bold text-blue-800 mb-3 text-lg">判別式 <Latex math="\Delta" /> (Delta)</h3>
            <p className="text-slate-700 mb-2">判別式是用來判斷一元二次方程式的根的情況，不用真的解方程就能知道答案的性質。</p>
            <p className="text-slate-700 mb-2">考慮二次方程 <Latex math="ax^2 + bx + c = 0" />，其中 <Latex math="a \neq 0" />：</p>
            <div className="text-center my-4 bg-white p-3 rounded shadow-sm border border-slate-200">
              <span className="text-xl font-bold text-blue-600"><Latex math="\Delta = b^2 − 4ac" /></span>
            </div>
            <div className="grid gap-3">
              <div className="bg-white p-3 rounded flex items-center shadow-sm">
                <span className="min-w-[5.5rem] whitespace-nowrap inline-flex justify-center items-center font-bold text-slate-700 bg-red-100 text-center rounded px-2 py-1 mr-3"><Latex math="\Delta > 0" /></span>
                <span className="text-slate-700">有<span className="font-bold text-red-600">兩個相異</span>實根</span>
              </div>
              <div className="bg-white p-3 rounded flex items-center shadow-sm">
                <span className="min-w-[5.5rem] whitespace-nowrap inline-flex justify-center items-center font-bold text-slate-700 bg-green-100 text-center rounded px-2 py-1 mr-3"><Latex math="\Delta = 0" /></span>
                <span className="text-slate-700">有<span className="font-bold text-green-600">一個二重</span>實根 (兩個相等的實根)</span>
              </div>
              <div className="bg-white p-3 rounded flex items-center shadow-sm">
                <span className="min-w-[5.5rem] whitespace-nowrap inline-flex justify-center items-center font-bold text-slate-700 bg-slate-200 text-center rounded px-2 py-1 mr-3"><Latex math="\Delta < 0" /></span>
                <span className="text-slate-700"><span className="font-bold text-slate-600">沒有</span>實根</span>
              </div>
            </div>
          </div>
          
          <div className="bg-amber-50 rounded-lg p-3 border border-amber-200 text-sm shadow-sm">
            <p className="text-amber-800 font-bold mb-1">💡 考試常見字眼：</p>
            <p className="text-slate-700 mb-2">判別式條件 → 題目常見字眼（關鍵字）</p>
            <div className="space-y-2 text-slate-700">
              <div className="bg-white rounded border border-amber-200 px-3 py-2">
                <span className="font-bold mr-2"><Latex math="\Delta < 0" /></span>
                <span>沒有實根、不相交</span>
              </div>
              <div className="bg-white rounded border border-amber-200 px-3 py-2">
                <span className="font-bold mr-2"><Latex math="\Delta = 0" /></span>
                <span>二重實根、相等實根、相切於一點、一個 x 截距、等根</span>
              </div>
              <div className="bg-white rounded border border-amber-200 px-3 py-2">
                <span className="font-bold mr-2"><Latex math="\Delta > 0" /></span>
                <span>相異實根、相交於兩點、兩個 x 截距</span>
              </div>
              <div className="bg-white rounded border border-amber-200 px-3 py-2">
                <span className="font-bold mr-2"><Latex math="\Delta \geq 0" /></span>
                <span>有實根</span>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="graph-relations" title="Δ 與圖像 x 截距的關係" num={2} color="green" activeSub={activeSub} sectionRef={s2}>
        <div className="space-y-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-800 mb-3">圖像與 <Latex math="x" /> 軸的關係 (<Latex math="y = ax^2 + bx + c" />)</h3>
            
            <div className="print-quadratic-graph-relations-grid grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm">
              <div className="bg-white p-3 border border-slate-200 rounded shadow-sm flex flex-col items-center">
                <div className="font-bold text-slate-800 mb-2 bg-red-100 px-3 py-1 rounded-full"><Latex math="\Delta > 0" /></div>
                <svg viewBox="0 0 100 100" className="w-24 h-24 mb-2">
                  <line x1="10" y1="70" x2="90" y2="70" stroke="#333" strokeWidth="2" />
                  <path d="M 20 20 Q 50 150 80 20" fill="none" stroke="#ef4444" strokeWidth="2" />
                  <circle cx="35.6" cy="70" r="3" fill="#333" />
                  <circle cx="64.4" cy="70" r="3" fill="#333" />
                </svg>
                <p>相交於<span className="font-bold text-red-600">兩個</span>點</p>
                <p className="text-xs text-slate-500 mt-1">(2個 x 截距)</p>
              </div>

              <div className="bg-white p-3 border border-slate-200 rounded shadow-sm flex flex-col items-center">
                <div className="font-bold text-slate-800 mb-2 bg-green-100 px-3 py-1 rounded-full"><Latex math="\Delta = 0" /></div>
                <svg viewBox="0 0 100 100" className="w-24 h-24 mb-2">
                  <line x1="10" y1="70" x2="90" y2="70" stroke="#333" strokeWidth="2" />
                  <path d="M 20 20 Q 50 120 80 20" fill="none" stroke="#22c55e" strokeWidth="2" />
                  <circle cx="50" cy="70" r="3" fill="#333" />
                </svg>
                <p>只<span className="font-bold text-green-600">接觸</span>於一點</p>
                <p className="text-xs text-slate-500 mt-1">(1個 x 截距)</p>
              </div>

              <div className="bg-white p-3 border border-slate-200 rounded shadow-sm flex flex-col items-center">
                <div className="font-bold text-slate-800 mb-2 bg-slate-200 px-3 py-1 rounded-full"><Latex math="\Delta < 0" /></div>
                <svg viewBox="0 0 100 100" className="w-24 h-24 mb-2">
                  <line x1="10" y1="85" x2="90" y2="85" stroke="#333" strokeWidth="2" />
                  <path d="M 20 20 Q 50 120 80 20" fill="none" stroke="#64748b" strokeWidth="2" />
                </svg>
                <p><span className="font-bold text-slate-600">不相交</span></p>
                <p className="text-xs text-slate-500 mt-1">(0個 x 截距)</p>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="find-unknowns" title="求未知數 (k 取值範圍)" num={3} color="red" activeSub={activeSub} sectionRef={s3}>
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 border border-red-200">
            <h3 className="font-bold text-slate-800 mb-3">考試實戰例題</h3>
            <div className="bg-red-50 p-3 rounded mb-3">
              <p className="text-sm text-green-700 mb-2">題目：</p>
              <p className="text-slate-800 mb-2">若二次方程 <Latex math="16x^2 + kx + 1 = 0" /> 有一個<span className="bg-yellow-200 px-1 rounded">二重實根</span>，求 <Latex math="k" /> 的值。</p>
            </div>
            
            <div className="my-2 bg-slate-100 p-3 rounded-lg text-slate-700 overflow-x-auto">
              <p className="text-sm font-semibold text-slate-600 mb-2">解題步驟：</p>
              <Latex math="\begin{aligned} & \because\ \text{方程有一個二重實根} \\ & \therefore & \Delta &= 0 \\ && (k)^2 − 4(16)(1) &= 0 \\ && k^2 − 64 &= 0 \\ && k^2 &= 64 \\ && k &= 8 \text{ 或 } −8 \end{aligned}" block />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <div className="bg-blue-50 p-3 rounded mb-3">
              <p className="text-sm text-green-700 mb-2">題目：</p>
              <p className="text-slate-800 mb-2">若 <Latex math="y = 3x^2 + 6x − (k + 2)" /> 的圖像與 <Latex math="x" /> 軸並<span className="bg-yellow-200 px-1 rounded">不相交</span>，求 <Latex math="k" /> 的取值範圍。</p>
            </div>
            
            <div className="my-2 bg-slate-100 p-3 rounded-lg text-slate-700 overflow-x-auto">
              <p className="text-sm font-semibold text-slate-600 mb-2">解題步驟：</p>
              <Latex math="\begin{aligned} & \because\ \text{圖像與 }x\text{ 軸並不相交} \\ & \therefore & \Delta &< 0 \\ && 6^2 − 4(3)[−(k+2)] &< 0 \\ && 36 + 12(k+2) &< 0 \\ && 3 + (k+2) &< 0 &\textcolor{blue}{\leftarrow \text{全式除以12}} \\ & \therefore & k &< −5 \end{aligned}" block />
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="roots-sum-product" title="兩根之和與兩根之積" num={4} color="purple" activeSub={activeSub} sectionRef={s4}>
        <div className="space-y-4">
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <h3 className="font-bold text-purple-800 mb-2">一般式的二次方程與根</h3>
            <p className="text-slate-700 mb-4">若 <Latex math="\alpha" /> 和 <Latex math="\beta" /> 為方程 <Latex math="ax^2 + bx + c = 0" /> 的兩個根，即使不知道實質的值，也可以利用係數求出：</p>
            
            <div className="print-roots-sum-product-grid grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-purple-100 flex flex-col items-center justify-center">
                <span className="text-slate-600 mb-2 font-bold">兩根之和 (Sum of roots)</span>
                <span className="text-xl text-purple-700 font-bold"><Latex math="\alpha + \beta = −\frac{b}{a}" /></span>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-purple-100 flex flex-col items-center justify-center">
                <span className="text-slate-600 mb-2 font-bold">兩根之積 (Product of roots)</span>
                <span className="text-xl text-purple-700 font-bold"><Latex math="\alpha\beta = \frac{c}{a}" /></span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-purple-100">
              <h4 className="font-bold text-slate-800 mb-2 text-sm border-b pb-1">長答例題</h4>
              <div className="bg-slate-50 rounded p-3 mb-3 text-slate-800">
                <p>已知二次方程 <Latex math="3x^2 − 5x + 2 = 0" /> 的根為 <Latex math="\alpha" />、<Latex math="\beta" />，求兩根之和及兩根之積。</p>
              </div>
              <div className="bg-blue-50 rounded p-3 overflow-x-auto">
                <Latex math="\begin{aligned}
&a=3,\ b=−5,\ c=2 \\
\alpha+\beta&=−\frac{b}{a}=−\frac{−5}{3}=\frac{5}{3} \\
\alpha\beta&=\frac{c}{a}=\frac{2}{3}
\end{aligned}" block />
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-purple-100 mt-4">
              <h4 className="font-bold text-slate-800 mb-2 text-sm border-b pb-1">常見變種</h4>
              <p className="text-slate-700 text-sm mb-2">題目有機會考 <Latex math="(\alpha + \beta)" /> 和 <Latex math="\alpha\beta" /> 以外的變種，可將它們轉換為只包含 <Latex math="(\alpha + \beta)" /> 和 <Latex math="\alpha\beta" /> 的形式：</p>
              <div className="grid gap-3">
                <div className="bg-slate-100 p-3 rounded flex items-center justify-start gap-2 shadow-sm text-lg font-bold text-blue-800 overflow-x-auto"><span className="shrink-0 font-sans">1.</span><Latex math="\alpha^2 + \beta^2 = (\alpha + \beta)^2 − 2\alpha\beta" /></div>
                <div className="bg-slate-100 p-3 rounded flex items-center justify-start gap-2 shadow-sm text-lg font-bold text-blue-800 overflow-x-auto"><span className="shrink-0 font-sans">2.</span><Latex math="(\alpha − \beta)^2 = (\alpha + \beta)^2 − 4\alpha\beta" /></div>
                <div className="bg-slate-100 px-3 py-2 rounded flex items-start justify-start gap-2 shadow-sm text-lg font-bold text-blue-800 overflow-x-auto"><span className="shrink-0 -mt-1 font-sans">3.</span><Latex math={String.raw`\begin{aligned}
(\alpha−1)(\beta−1)&=\alpha\beta−\beta−\alpha+1 \\
&=\alpha\beta−(\alpha+\beta)+1
\end{aligned}`} block left compact /></div>
                <div className="bg-slate-100 p-3 rounded flex items-center justify-start gap-2 shadow-sm text-lg font-bold text-blue-800 overflow-x-auto"><span className="shrink-0 font-sans">4.</span><Latex math="\frac{1}{\alpha}+\frac{1}{\beta} = \frac{\alpha+\beta}{\alpha\beta}" /></div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg shadow-sm border border-blue-100 mt-4">
              <h4 className="font-bold text-blue-800 mb-2 text-sm border-b border-blue-200 pb-1">求 <Latex math="(\alpha-\beta)^2" /> 的算法</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-slate-700 mb-3">
                <li>先找兩根之和：<Latex math="\alpha+\beta=-\frac{b}{a}" inline /></li>
                <li>再找兩根之積：<Latex math="\alpha\beta=\frac{c}{a}" inline /></li>
                <li>代入 <Latex math="(\alpha-\beta)^2=(\alpha+\beta)^2-4\alpha\beta" inline /></li>
              </ol>
              <div className="bg-white rounded p-3 overflow-x-auto">
                <Latex math="\begin{aligned}
(\alpha-\beta)^2
&=(\alpha+\beta)^2-4\alpha\beta \\
&=\left(-\frac{b}{a}\right)^2-4\left(\frac{c}{a}\right) \\
&=\frac{b^2-4ac}{a^2} \\
&=\frac{\Delta}{a^2}
\end{aligned}" block />
              </div>
              <p className="text-xs text-blue-700 mt-2">所以只要求 <Latex math="(\alpha-\beta)^2" inline />，不用先解出 <Latex math="\alpha" inline /> 和 <Latex math="\beta" inline />；其中 <Latex math="a\ne0" inline />。</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-purple-100 mt-4">
              <h4 className="font-bold text-slate-800 mb-2 text-sm border-b pb-1">MC例題</h4>
              <div className="bg-slate-50 rounded p-3 mb-3 text-slate-800">
                <p className="border-b border-slate-200 pb-3 mb-3">設 <Latex math="k" /> 為常數。若二次方程 <Latex math="x^2 + kx − 3 = 0" /> 的根為 <Latex math="\alpha" /> 及 <Latex math="\beta" />，則 <Latex math="\alpha^2+\beta^2" /> = ?</p>
                <div className="text-slate-700 text-sm">
                <p className="mb-1">A. <Latex math="k^2 + 4" /></p>
                <p className="mb-1">B. <Latex math="k^2 + 6" /></p>
                <p className="mb-1">C. <Latex math="k^2 − 4" /></p>
                <p>D. <Latex math="k^2 − 8" /></p>
                </div>
              </div>
              <div className="bg-emerald-50 rounded p-3 overflow-x-auto">
                <Latex math="\begin{aligned}
&\colorbox{#fef08a}{$\alpha+\beta$}=−\frac{b}{a}=\colorbox{#fef08a}{$−k$},\quad \colorbox{#fbcfe8}{$\alpha\beta$}=\frac{c}{a}=\colorbox{#fbcfe8}{$−3$} \\
&\alpha^2+\beta^2=(\colorbox{#fef08a}{$\alpha+\beta$})^2−2\colorbox{#fbcfe8}{$\alpha\beta$} \\
&\phantom{\alpha^2+\beta^2}=(\colorbox{#fef08a}{$−k$})^2−2(\colorbox{#fbcfe8}{$−3$}) \\
&\phantom{\alpha^2+\beta^2}=k^2+6
\end{aligned}" block />
              </div>
              <p className="mt-2 text-slate-700 font-bold">正確選擇：B</p>
            </div>
          </div>
        </div>
      </CollapsibleSection>
    </>
  );
}

// ========================================
// CH4 餘式定理 & 因式定理 (F4)
// ========================================
const CubicFactorCalculatorNotes = ({ onBack }) => {
  const s1 = useRef(null);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-l-4 border-blue-500">
        <button
          type="button"
          onClick={onBack}
          className="text-blue-600 hover:text-blue-800 font-semibold text-sm mb-4"
        >
          ← 返回 CH4 三次方程的因式分解
        </button>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">一元三次方程因式分解</h1>
        <p className="text-slate-600">CASIO fx-50FH II 計算機程式</p>
      </div>

      <CollapsibleSection id="cubic-calculator" title="計算機使用（Cubic Program）" num={1} color="blue" activeSub={null} sectionRef={s1}>
        <div className="space-y-6">
          <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4">
            <p className="text-red-700 font-bold">⚠️ 程式需要在 CMPLX 模式下執行</p>
            <p className="text-slate-700 text-sm mt-2">因此選擇 <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">Prog</span> <span className="bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded">2</span> 後，再按 <span className="bg-gray-900 text-white text-xs font-mono px-2 py-1 rounded font-bold">2</span> 選用 CMPLX 模式。</p>
          </div>

          <div>
            <h3 className="text-blue-900 font-bold mb-3">📝 輸入程式</h3>
            <div className="bg-blue-50 p-3 rounded-lg mb-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                <strong>進入程式編輯模式</strong>
              </div>
              <div className="flex flex-wrap gap-1 items-center text-sm">
                <span className="px-2 py-1 bg-gray-300 text-gray-800 rounded text-xs font-bold">MODE</span>
                <span className="px-2 py-1 bg-gray-300 text-gray-800 rounded text-xs font-bold">MODE</span>
                <span className="text-blue-900 font-bold">→</span>
                <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">6</span>
                <span className="text-gray-500 text-xs">(PRGM)</span>
                <span className="text-blue-900 font-bold">→</span>
                <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">1</span>
                <span className="text-gray-500 text-xs">(EDIT)</span>
                <span className="text-blue-900 font-bold">→</span>
                <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">2</span>
                <span className="text-gray-500 text-xs">(Prog 2)</span>
                <span className="text-blue-900 font-bold">→</span>
                <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">2</span>
                <span className="text-gray-500 text-xs">(CMPLX)</span>
              </div>
            </div>

            <div className="bg-blue-50 p-3 rounded-lg mb-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                <strong>按以下程式逐行輸入</strong>
              </div>
              <div className="bg-black rounded-lg p-3 font-mono text-green-400 text-sm overflow-x-auto whitespace-pre leading-7">
                <div>?→A : ?→B : −B ÷ (3A) → B : ?→C : C ÷ A → C : ?→M :</div>
                <div>B³ − BAns ÷ 2 − M ÷ (2A) → M : √((C ÷ 3 − B²)^3 + Ans²) M+ :</div>
                <div>If Ans=Conjg(Ans) : Then ³√(M) + ³√(M − 2Ans) :</div>
                <div>Else 2³√(Abs(M)) cos(3⁻¹arg(M) : IfEnd : Ans + B → A ◢</div>
                <div>3B − Ans → M : M ÷ 2 + √(AM − C + M² ÷ 4) M− → B ◢ M</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
              <h4 className="font-bold text-blue-900 mb-3">⌨️ 特殊符號輸入方法</h4>
              <p className="text-xs text-slate-500 mb-3">◀ 是計算機的 Replay 左鍵；輸入程式指令時，先按 <strong>SHIFT + 3</strong>，再按 Replay 左鍵切換到相應選單。</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {[
                  { symbol: '?', keys: ['SHIFT', '3', '1'] },
                  { symbol: '→', keys: ['SHIFT', '3', '2'] },
                  { symbol: ':', keys: ['SHIFT', '3', '3'] },
                  { symbol: '◢', keys: ['SHIFT', '3', '4'] },
                  { symbol: 'Conjg(', keys: ['SHIFT', ','] },
                  { symbol: 'arg(', keys: ['SHIFT', '('] },
                  { symbol: 'Abs(', keys: ['SHIFT', ')'] },
                  { symbol: '∛(', keys: ['SHIFT', 'x³'] },
                  { symbol: 'M−', keys: ['SHIFT', 'M+'] },
                  { symbol: 'If', keys: ['SHIFT', '3', '◀', '1'] },
                  { symbol: 'Then', keys: ['SHIFT', '3', '◀', '2'] },
                  { symbol: 'Else', keys: ['SHIFT', '3', '◀', '◀', '1'] },
                  { symbol: 'IfEnd', keys: ['SHIFT', '3', '◀', '◀', '2'] },
                ].map((item) => (
                  <div key={item.symbol} className="flex items-center gap-2 p-2 bg-white rounded border border-gray-200">
                    <span className="w-20 shrink-0 text-center text-lg font-bold text-blue-900">{item.symbol}</span>
                    <div className="flex flex-wrap gap-1">
                      {item.keys.map((key, keyIndex) => (
                        <span key={`${item.symbol}-${key}-${keyIndex}`} className={`px-2 py-1 rounded text-xs font-bold shadow-sm ${key === 'SHIFT' ? 'bg-gray-300 text-yellow-700' : 'bg-gray-900 text-white'}`}>{key}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4">
            <h3 className="text-green-800 font-bold mb-3">🎯 執行程式</h3>
            <div className="space-y-2 text-sm text-slate-700">
              <p><span className="font-bold text-green-700">1.</span> 按 <span className="px-2 py-1 bg-orange-500 text-white rounded text-xs font-bold">Prog</span> → <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">2</span>，執行 Prog 2。</p>
              <p><span className="font-bold text-green-700">2.</span> 依照計算機顯示輸入三次方程的係數，按 <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">EXE</span> 確認每一項。</p>
            </div>
          </div>

          <div className="bg-indigo-50 border-2 border-indigo-300 rounded-xl p-4">
            <h3 className="text-indigo-900 font-bold mb-3">🧪 測試例題：檢查程式是否輸入正確</h3>
            <div className="bg-white rounded-lg p-3 border border-indigo-200 text-center mb-3">
              <p className="text-sm text-slate-600 mb-2">解一元三次方程：</p>
              <Latex math="x^3-6x^2+11x-6=0" block />
            </div>
            <p className="text-sm text-slate-700 mb-2">程式執行後，依次輸入四個係數：</p>
            <div className="flex flex-wrap items-center gap-2 text-sm mb-3">
              <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">1</span>
              <span className="text-slate-500">EXE</span>
              <span className="text-indigo-700 font-bold">→</span>
              <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">(−) 6</span>
              <span className="text-slate-500">EXE</span>
              <span className="text-indigo-700 font-bold">→</span>
              <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">11</span>
              <span className="text-slate-500">EXE</span>
              <span className="text-indigo-700 font-bold">→</span>
              <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">(−) 6</span>
              <span className="text-slate-500">EXE</span>
            </div>
            <div className="bg-green-100 rounded-lg p-3 text-sm text-green-900 border border-green-200">
              <p className="font-bold mb-1">預期結果：</p>
              <p>之後每按一次 <span className="px-2 py-1 bg-gray-900 text-white rounded text-xs font-bold">EXE</span>，應逐個得到三個根 <strong>1、2、3</strong>。</p>
              <p className="mt-1 text-xs">顯示次序可能不同；只要三個答案都是 1、2、3，即代表程式輸入正確。</p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-amber-800 text-sm">💡 主頁只需要掌握因式分解步驟；計算機程式的輸入方法可在本頁按上面的步驟慢慢輸入。</p>
          </div>
        </div>
      </CollapsibleSection>
    </>
  );
};

export const RemainderFactorNotes = ({ activeSub }) => {
  const [showCalculator, setShowCalculator] = useState(false);
  const s1 = useRef(null), s2 = useRef(null), s3 = useRef(null), s4 = useRef(null), s5 = useRef(null), s6 = useRef(null);
  const longDivisionSteps = [
    {
      instruction: <>把 <Latex math="6x^2" /> 除以 <Latex math="2x" />，得到商式第一項。</>,
      note: { math: '6x^2\\div 2x=3x', color: 'blue' },
    },
    {
      instruction: <>用 <Latex math="3x" /> 乘整個除式 <Latex math="2x+1" />，把乘積寫在下方。</>,
      note: { math: '3x(2x+1)=6x^2+3x', color: 'green' },
    },
    {
      instruction: <>把 <Latex math="6x^2+7x+7" /> 減去 <Latex math="6x^2+3x" />，同次項對齊後相減。</>,
      note: { math: '(6x^2+7x+7)-(6x^2+3x)=4x+7', color: 'red' },
    },
    {
      instruction: <>把新首項 <Latex math="4x" /> 除以 <Latex math="2x" />，得到商式下一項。</>,
      note: { math: '4x\\div 2x=2', color: 'blue' },
    },
    {
      instruction: <>用 <Latex math="2" /> 乘整個除式 <Latex math="2x+1" />，包括括號內兩項。</>,
      note: { math: '2(2x+1)=4x+2', color: 'green' },
    },
    {
      instruction: <>從 <Latex math="4x+7" /> 減去 <Latex math="4x+2" />，得到餘式。</>,
      note: { math: '(4x+7)-(4x+2)=5\\ (餘式)', color: 'red' },
    },
  ];

  const PolynomialLongDivisionStep = ({ stage }) => {
    const columnX = [159, 239, 319];
    const colors = {
      blue: { fill: '#e4f5ff', stroke: '#299dcc' },
      green: { fill: '#e3f7eb', stroke: '#18a66a' },
      red: { fill: '#ffe7ec', stroke: '#d5677b' },
      teal: { fill: '#ccfbf1', stroke: '#0f766e' },
    };
    const highlight = (x, y, width, color) => (
      <rect
        x={x}
        y={y - 22}
        width={width}
        height="29"
        rx="2"
        fill={colors[color].fill}
        stroke={colors[color].stroke}
        strokeWidth="1"
      />
    );
    const term = (column, y, coefficient, sign = '', power = 1, color = '') => {
      const x = columnX[column];
      const left = sign ? x - 43 : x - 15;
      const right = sign ? x + 12 : power === 2 ? x + 21 : x + 12;
      return (
        <g key={`${column}-${y}-${coefficient}-${sign}`}>
          {color && highlight(left, y, right - left, color)}
          {sign && <text x={x - 35} y={y} textAnchor="middle">{sign}</text>}
          {coefficient !== 1 && <text x={x - 2} y={y} textAnchor="end">{coefficient}</text>}
          <text x={x} y={y} fontStyle="italic">x</text>
          {power === 2 && <text x={x + 12} y={y - 9} fontSize="14">2</text>}
        </g>
      );
    };
    const constant = (y, value, sign = '', color = '') => (
      <g key={`constant-${y}-${value}-${sign}`}>
        {color && highlight(
          sign ? columnX[2] - 43 : columnX[2] - String(value).length * 11.01 - 2,
          y,
          sign ? 45 : String(value).length * 11.01 + 4,
          color
        )}
        {sign && <text x={columnX[2] - 35} y={y} textAnchor="middle">{sign}</text>}
        <text x={columnX[2]} y={y} textAnchor="end">{value}</text>
      </g>
    );
    const line = (y, start = 117) => (
      <path d={`M ${start} ${y} H 330`} fill="none" stroke="#171717" strokeWidth="1.2" />
    );
    return (
      <svg
        className="mx-auto my-1 block w-full max-w-[390px]"
        viewBox="0 0 370 238"
        role="img"
        aria-label={`多項式長除式，步驟 ${stage}`}
      >
        <title>{`長除法步驟 ${stage}`}</title>
        <g fontFamily='"Times New Roman", serif' fontSize="22" fill="#171717">
          <path d="M 330 46 H 100 Q 115 62 100 79" fill="none" stroke="#171717" strokeWidth="1.2" />
          {highlight(23, 72, 59, 'teal')}
          <text x="25" y="72">2<tspan fontStyle="italic">x</tspan></text>
          <text x="51" y="72">+</text>
          <text x="69" y="72">1</text>
          {term(1, 35, 3, '', 1, stage === 1 ? 'blue' : stage === 2 ? 'green' : '')}
          {stage >= 4 && constant(35, 2, '+', stage === 4 ? 'blue' : stage === 5 ? 'green' : '')}
          {term(0, 72, 6, '', 2, stage === 1 ? 'blue' : '')}
          {term(1, 72, 7, '+')}
          {constant(72, 7, '+')}
          {stage >= 1 && term(0, 105, 6, '', 2)}
          {stage >= 2 && term(1, 105, 3, '+', 1, stage === 2 ? 'green' : '')}
          {stage >= 2 && line(115)}
          {stage >= 3 && term(1, 143, 4, '+', 1, stage === 3 ? 'red' : stage === 4 ? 'blue' : '')}
          {stage >= 3 && constant(143, 7, '+', stage === 3 ? 'red' : '')}
          {stage >= 4 && term(1, 176, 4, '+')}
          {stage >= 5 && constant(176, 2, '+', stage === 5 ? 'green' : '')}
          {stage === 6 && line(186, 200)}
          {stage === 6 && constant(214, 5, '', 'red')}
        </g>
      </svg>
    );
  };

  if (showCalculator) {
    return <CubicFactorCalculatorNotes onBack={() => setShowCalculator(false)} />;
  }

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-l-4 border-teal-500">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">CH4 續多項式</h1>
        <p className="text-slate-600">掌握餘式定理、因式定理與三次方程的因式分解</p>
      </div>

      <CollapsibleSection id="remainder" title="餘式定理" num="1." color="teal" activeSub={activeSub} sectionRef={s1}>
        <div className="space-y-4">
          <div className="bg-teal-50 rounded-lg p-4 border border-teal-200">
            <h3 className="font-bold text-teal-800 mb-3">📝 核心概念</h3>
            <p className="text-slate-700 mb-3">當 <Latex math="f(x)" /> 除以<span className="text-red-600 font-bold">除式</span>，所得的餘數可以用 <Latex math="f(\text{相反數})" /> 求得</p>
            <div className="bg-white rounded-lg p-3 mb-3">
              <p className="text-sm text-slate-600 mb-2">例子：</p>
              <p className="text-slate-700"><Latex math="f(x)" /> 除以 <span className="bg-yellow-200 px-1 rounded"><Latex math="x + 3" /></span>，所得的餘數是 <Latex math="−8" /></p>
              <div className="mt-2 pl-4 border-l-2 border-teal-300">
                <p className="text-sm text-slate-600"><span className="text-green-600 font-bold">3</span> 的相反是 <span className="text-red-600 font-bold">−3</span></p>
                <p className="text-lg mt-1"><Latex math="f(−3) = −8" /> ← <span className="text-sm text-slate-500">填餘數</span></p>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-amber-800 text-sm">📌 註：做長答題時，如果題目沒有提及 <Latex math="f(x)" />，需設 <Latex math="f(x)" /></p>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-teal-200">
            <h3 className="font-bold text-teal-700 mb-3">Step 1：找相應的 <Latex math="f(x)" /></h3>
            <p className="text-sm text-red-600 font-medium mb-3">Case 1：找相反數</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-slate-200"><th className="text-left py-2 px-3 text-slate-600">除式</th><th className="text-left py-2 px-3 text-slate-600">找</th></tr></thead>
                <tbody>
                  <tr className="border-b border-slate-100"><td className="py-2 px-3">除以 <Latex math="x + 3" /></td><td className="py-2 px-3">→ 找 <Latex math="f(−3)" /></td></tr>
                  <tr className="border-b border-slate-100"><td className="py-2 px-3">除以 <Latex math="x − 4" /></td><td className="py-2 px-3">→ 找 <Latex math="f(4)" /></td></tr>
                  <tr className="border-b border-slate-100"><td className="py-2 px-3">除以 <Latex math="2x + 5" /></td><td className="py-2 px-3">→ 找 <Latex math="f(−\frac{5}{2})" /></td></tr>
                  <tr><td className="py-2 px-3">除以 <Latex math="3x − 7" /></td><td className="py-2 px-3">→ 找 <Latex math="f(\frac{7}{3})" /></td></tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
              <p className="text-sm text-blue-800"><span className="font-bold">💡 技巧（當 <Latex math="ax + b" /> 形式）：</span></p>
              <div className="mt-2 flex items-center gap-2 text-sm"><span>令 <Latex math="\textcolor{blue}{a}x \textcolor{red}{+b} = 0" /></span><span>→</span><span><Latex math="x = \frac{\textcolor{red}{−b}}{\textcolor{blue}{a}}" /></span></div>
              <p className="text-sm text-slate-600 mt-2"><span className="bg-cyan-200 px-1 rounded">前面數字</span>放分母，<span className="bg-pink-200 px-1 rounded">後面數字相反數</span>放分子</p>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="factor" title="因式定理" num="2." color="orange" activeSub={activeSub} sectionRef={s2}>
        <div className="space-y-4">
          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <h3 className="font-bold text-orange-800 mb-3">📝 核心概念</h3>
            <p className="text-slate-700 mb-2">因式定理 = 餘式定理的<span className="bg-yellow-200 px-1 rounded font-bold">餘數 = 0</span> 版本</p>
            <div className="bg-white rounded-lg p-3 space-y-3">
              <div>
                <p className="text-sm text-slate-600 mb-1">例子 1：</p>
                <p className="text-slate-700"><Latex math="f(x)" /> 可被 <Latex math="x − 2" /> <span className="bg-yellow-200 px-1 rounded font-bold">整除</span></p>
                <p className="text-lg mt-1 pl-4">→ <Latex math="f(2) = 0" /></p>
              </div>
              <div className="border-t border-slate-200 pt-3">
                <p className="text-sm text-slate-600 mb-1">例子 2：</p>
                <p className="text-slate-700">已知 <Latex math="x + 3" /> 是 <Latex math="f(x)" /> 的<span className="bg-yellow-200 px-1 rounded font-bold">因式</span></p>
                <p className="text-lg mt-1 pl-4">→ <Latex math="f(−3) = 0" /></p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-orange-200">
            <h3 className="font-bold text-orange-700 mb-3">📋 證明/判斷題型</h3>
            <div className="bg-amber-50 rounded-lg p-3">
              <p className="text-sm text-slate-600 mb-2">例：判斷 <Latex math="x + 4" /> 是否 <Latex math="f(x)" /> 的因式?</p>
              <div className="mt-2 space-y-2">
                <p className="text-slate-700">→ 代數計 <Latex math="f(−4)" /> 是否 <Latex math="= 0" /> ？</p>
                <div className="flex items-center gap-4 text-sm mt-2">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded">= 0 → Yes ✓</span>
                  <span className="bg-red-100 text-red-700 px-2 py-1 rounded">≠ 0 → No ✗</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-teal-50 to-orange-50 rounded-lg p-4 border border-slate-200">
            <h3 className="font-bold text-slate-700 mb-3">🔑 關鍵字對照</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-lg p-3">
                <p className="font-bold text-teal-600 mb-2">餘式定理</p>
                <ul className="space-y-1 text-slate-600"><li>• 除以...</li><li>• 餘數為...</li><li>• 餘數相等</li></ul>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="font-bold text-orange-600 mb-2">因式定理</p>
                <ul className="space-y-1 text-slate-600"><li>• 整除</li><li>• ...的因式</li><li>• 可被...除盡</li></ul>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="algebraic-fractions" title="代數分式四則運算" num={3} color="purple" activeSub={activeSub} sectionRef={s3}>
        <div className="space-y-4">
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <h3 className="font-bold text-purple-800 mb-3">DSE 代數分式題目 作答技巧</h3>
            <ol className="list-decimal pl-5 space-y-2 text-slate-700 font-medium">
              <li><span className="font-bold">分母交叉乘分子</span>（分母拍埋，記得加括號）</li>
              <li><span className="font-bold">分子拆括號</span>（分母不用拆）</li>
              <li><span className="font-bold">分子化簡</span></li>
            </ol>
          </div>

          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <h3 className="font-bold text-purple-700 mb-3">例題：代數分式四則混算</h3>
            <div className="bg-amber-50 rounded-lg p-3 text-center mb-4 overflow-x-auto">
              <Latex math="\frac{3}{2x-3} + \frac{9}{5-6x}" block />
            </div>

            <h4 className="font-bold text-green-700 mb-2">Step 1：分母交叉乘分子</h4>
            <div className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm overflow-x-auto">
              <div className="flex min-w-max items-center gap-4 text-slate-700">
                <span className="text-xl">=</span>
                <Latex math="\frac{3\colorbox{#bbf7d0}{$(5-6x)$}+9\colorbox{#fef08a}{$(2x-3)$}}{\colorbox{#fef08a}{$(2x-3)$}\colorbox{#bbf7d0}{$(5-6x)$}}" block />
                <div className="text-sm text-slate-500 leading-8">
                  <p>← 分母交叉乘分子</p>
                  <p>← 分母拍埋加括號</p>
                </div>
              </div>
            </div>

            <h4 className="font-bold text-green-700 mt-4 mb-2">Step 2：分子拆括號</h4>
            <div className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm overflow-x-auto">
              <div className="flex min-w-max items-center gap-4 text-slate-700">
                <span className="text-xl">=</span>
                <Latex math="\frac{15-18x+18x-27}{(2x-3)(5-6x)}" block />
                <div className="text-sm text-slate-500 leading-8">
                  <p>← 分子拆括號</p>
                  <p>← 分母不需拆括號</p>
                </div>
              </div>
            </div>

            <h4 className="font-bold text-green-700 mt-4 mb-2">Step 3：分子化簡</h4>
            <div className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm overflow-x-auto">
              <div className="flex min-w-max items-center gap-4 text-slate-700">
                <span className="text-xl">=</span>
                <Latex math="\frac{-12}{(2x-3)(5-6x)}" block />
                <p className="text-sm text-slate-500 whitespace-nowrap">← 分子化簡</p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <p className="text-red-700 font-bold">⚠️ 小心：負號和括號</p>
            <p className="text-slate-700 mt-1">分母有代數式時，交叉相乘必須拍埋加括號，拆分子時每一項都要乘入括號內。</p>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="division-expression" title="多項式的除法" num={4} color="green" activeSub={activeSub} sectionRef={s4}>
        <div className="space-y-4">
          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
            <h3 className="font-bold text-indigo-900 mb-2">開始之前：先認清長除式的四個位置</h3>
            <p className="text-slate-700 mb-3">先看這個多項式長除式。記住：「除式」是用來除的式；「被除式」是被除的式。</p>
            <p className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900">
              <strong>分辨小技巧：</strong>DSE 常見題目中，被除式通常是次數較高的式。本例中 <Latex math="6x^2+7x+7" /> 是二次式，<Latex math="2x+1" /> 是一次式，所以二次式是被除式。不過這只是幫助辨認的提示，最終仍要按題目的除法次序判斷。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <div className="rounded-lg bg-white p-3">
                <svg className="mx-auto block w-full max-w-[390px]" viewBox="0 0 440 190" role="img" aria-label="多項式長除式位置示意：除式2x加1在左，被除式6x平方加7x加7在括號內，商式3x加2在上方，餘式5在下方">
                  <title>多項式長除式的四個位置</title>
                  <path d="M 405 55 H 143 Q 159 72 143 89" fill="none" stroke="#334155" strokeWidth="1.5" />
                  <rect x="289" y="18" width="98" height="31" rx="3" fill="#f3e8ff" stroke="#9333ea" />
                  <text x="338" y="41" textAnchor="middle" fontSize="22" fill="#581c87">3x + 2</text>
                  <rect x="16" y="68" width="111" height="31" rx="3" fill="#ccfbf1" stroke="#0f766e" />
                  <text x="71" y="91" textAnchor="middle" fontSize="21" fill="#115e59">2x + 1</text>
                  <rect x="158" y="68" width="230" height="31" rx="3" fill="#dbeafe" stroke="#2563eb" />
                  <text x="273" y="91" textAnchor="middle" fontSize="21" fill="#1e3a8a">6x² + 7x + 7</text>
                  <path d="M 158 116 H 388" fill="none" stroke="#334155" strokeWidth="1.2" />
                  <rect x="345" y="127" width="43" height="31" rx="3" fill="#ffedd5" stroke="#ea580c" />
                  <text x="366" y="150" textAnchor="middle" fontSize="22" fill="#9a3412">5</text>
                </svg>
              </div>
              <div className="grid grid-cols-1 gap-2 text-sm">
                <div className="rounded bg-teal-100 p-2 text-teal-900"><strong>除式：</strong><Latex math="2x+1" />，用來除的式，在括號左邊。</div>
                <div className="rounded bg-blue-100 p-2 text-blue-900"><strong>被除式：</strong><Latex math="6x^2+7x+7" />，被除的式，在括號裏面。</div>
                <div className="rounded bg-purple-100 p-2 text-purple-900"><strong>商式：</strong><Latex math="3x+2" />，除出來的結果，寫在上方。</div>
                <div className="rounded bg-orange-100 p-2 text-orange-900"><strong>餘式：</strong><Latex math="5" />，除完後剩下的式，寫在最下方。</div>
              </div>
            </div>
            <p className="mt-3 rounded-lg bg-white p-3 text-slate-700">核對：<Latex math="\colorbox{#dbeafe}{$6x^2+7x+7$}=\colorbox{#ccfbf1}{$(2x+1)$}\colorbox{#f3e8ff}{$(3x+2)$}+\colorbox{#ffedd5}{$5$}" />。所以 <strong>被除式 = 除式 × 商式 + 餘式</strong>。</p>
          </div>

          <div className="bg-white rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-700 mb-2">1. 先用長除式計算 <Latex math="(6x^2+7x+7)\div(2x+1)" /></h3>
            <p className="text-slate-700 mb-4">每一步都保留完整長除式。先看步驟說明，再對照藍、綠、紅色長方框標示的部分。</p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {longDivisionSteps.map((step, index) => (
                <section key={index} className="rounded-lg border border-slate-300 bg-white p-4">
                  <h4 className="font-bold text-green-700 mb-2">步驟 {index + 1}</h4>
                  <p className="text-slate-700 text-sm leading-6 mb-3">{step.instruction}</p>
                  <PolynomialLongDivisionStep stage={index + 1} />
                  <p className={`rounded text-center text-sm leading-6 mt-3 p-2 ${
                    step.note.color === 'blue' ? 'bg-sky-50' :
                    step.note.color === 'green' ? 'bg-green-50' : 'bg-rose-50'
                  }`}>
                    <span className={{
                      blue: 'text-sky-700',
                      green: 'text-green-700',
                      red: 'text-rose-700',
                    }[step.note.color]}>
                      <Latex math={step.note.math} />
                    </span>
                  </p>
                </section>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-emerald-50 border border-emerald-200 p-4">
              <p className="text-emerald-800 font-bold mb-1">答案</p>
              <p className="text-slate-700">商式是 <Latex math="3x+2" />，餘式是 <Latex math="5" />。</p>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <h3 className="font-bold text-amber-800 mb-2">缺少某次方時，記得補 0</h3>
            <p className="text-slate-700">如被除式缺少某個次方，先以係數 0 補上，方便同次項對齊。例：<Latex math="2x^3+5x+4" /> 沒有 <Latex math="x^2" /> 項，排位時補寫 <Latex math="0x^2" />。</p>
            <div className="relative mx-auto mt-3 w-full max-w-[520px]" style={{ aspectRatio: '520 / 112' }} role="group" aria-label="多項式長除式位置示意：括號左邊是除式，括號內是被除式，橙框標示補上的零次項">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 520 112" aria-hidden="true">
                <path d="M 500 42 H 158 Q 174 58 158 75" fill="none" stroke="#334155" strokeWidth="1.5" />
                <rect x="10" y="52" width="139" height="31" rx="3" fill="#ccfbf1" stroke="#0f766e" />
                <rect x="174" y="52" width="328" height="31" rx="3" fill="#dbeafe" stroke="#2563eb" />
                <rect x="274" y="54" width="57" height="27" rx="2" fill="#ffedd5" stroke="#ea580c" />
              </svg>
              <div className="absolute left-[15.2%] top-[60%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(10px,4vw,21px)] text-teal-900">
                <Latex math="x^2-2x+3" />
              </div>
              <div className="absolute left-[45.2%] top-[60%] -translate-x-full -translate-y-1/2 whitespace-nowrap text-[clamp(10px,4vw,21px)] text-blue-900">
                <Latex math="2x^3" />
              </div>
              <div className="absolute left-[50%] top-[60%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(10px,4vw,21px)] text-blue-900">
                <Latex math="+" />
              </div>
              <div className="absolute left-[61.5%] top-[60%] -translate-x-full -translate-y-1/2 whitespace-nowrap text-[clamp(10px,4vw,21px)] text-blue-900">
                <Latex math="0x^2" />
              </div>
              <div className="absolute left-[66.3%] top-[60%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(10px,4vw,21px)] text-blue-900">
                <Latex math="+" />
              </div>
              <div className="absolute left-[77.9%] top-[60%] -translate-x-full -translate-y-1/2 whitespace-nowrap text-[clamp(10px,4vw,21px)] text-blue-900">
                <Latex math="5x" />
              </div>
              <div className="absolute left-[82.7%] top-[60%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(10px,4vw,21px)] text-blue-900">
                <Latex math="+" />
              </div>
              <div className="absolute left-[94.2%] top-[60%] -translate-x-full -translate-y-1/2 whitespace-nowrap text-[clamp(10px,4vw,21px)] text-blue-900">
                <Latex math="4" />
              </div>
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-3 text-sm">
              <span className="rounded border border-teal-700 bg-teal-100 px-2 py-1 text-teal-900">除式：<Latex math="x^2-2x+3" /></span>
              <span className="rounded border border-blue-600 bg-blue-100 px-2 py-1 text-blue-900">被除式：<Latex math="2x^3+5x+4" /></span>
              <span className="rounded border border-orange-600 bg-orange-100 px-2 py-1 text-orange-900">橙框：補上的 <Latex math="0x^2" /></span>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-800 mb-3">2. 除法算式</h3>
            <p className="text-slate-700 mb-3">長除法完成後，可以把結果寫成以下關係：</p>
            <div className="bg-white rounded-lg p-4 overflow-x-auto">
              <Latex math="\begin{aligned} \colorbox{#dbeafe}{$\text{被除式}$} &= \colorbox{#ccfbf1}{$\text{除式}$} \times \colorbox{#f3e8ff}{$\text{商式}$} + \colorbox{#ffedd5}{$\text{餘式}$} \\ \colorbox{#dbeafe}{$f(x)$} &= \colorbox{#ccfbf1}{$p(x)$} \cdot \colorbox{#f3e8ff}{$Q(x)$} + \colorbox{#ffedd5}{$R(x)$} \end{aligned}" block />
            </div>
            <p className="text-slate-700 mt-3">其中餘式 <Latex math="R(x)" /> 的次數必須小於除式 <Latex math="p(x)" /> 的次數。以上例子可寫成 <Latex math="\colorbox{#dbeafe}{$6x^2+7x+7$}=\colorbox{#ccfbf1}{$(2x+1)$}\colorbox{#f3e8ff}{$(3x+2)$}+\colorbox{#ffedd5}{$5$}" />。</p>
          </div>

          <div className="bg-white rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-700 mb-3">例 3</h3>
            <p className="text-slate-700 mb-3">設 <Latex math="f(x)" /> 為多項式。當 <Latex math="f(x)" /> 除以 <Latex math="x+2" />，商式是 <Latex math="x^2+3x-1" />，而餘式是 <Latex math="4" />。求多項式 <Latex math="f(x)" />。</p>
            <div className="bg-emerald-50 rounded-lg p-4 overflow-x-auto">
              <p className="text-green-700 font-bold mb-2">解</p>
              <p className="text-slate-600 mb-2">根據除法算式，可得：</p>
              <Latex math="\begin{aligned} f(x) &= (x+2)(x^2+3x-1)+4 \\ &= x(x^2+3x-1)+2(x^2+3x-1)+4 \\ &= x^3+3x^2-x+2x^2+6x-2+4 \\ &= x^3+5x^2+5x+2 \end{aligned}" block />
            </div>
            <p className="text-blue-700 font-bold mt-3">∴ <Latex math="f(x)=x^3+5x^2+5x+2" /></p>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="cubic-factorization" title="三次方程的因式分解" num={5} color="purple" activeSub={activeSub} sectionRef={s5}>
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <h3 className="font-bold text-purple-700 mb-3">例題：因式分解三次多項式</h3>
            <div className="bg-amber-50 rounded-lg p-3 mb-4">
              <p className="text-slate-700">設 <Latex math="f(x)=2x^3-3x^2-11x+6" />。已知 <Latex math="x+2" /> 是 <Latex math="f(x)" /> 的因式。因式分解 <Latex math="f(x)" />。</p>
            </div>
            <div className="space-y-3 text-slate-700">
              <div className="bg-blue-50 rounded-lg p-3 space-y-3">
                <p className="font-bold text-blue-800">方法 1：用直觀法找二次因式</p>
                <p>已知 <Latex math="x+2" /> 是因式，也可以用長除式除以 <Latex math="x+2" /> 求商；本例的商是 <Latex math="2x^2-7x+3" />（長除式步驟略）。以下改用直觀法逐格找出這個二次因式：</p>
                <div className="bg-white rounded-lg p-2 overflow-x-auto">
                  <Latex math="(\colorbox{#fef08a}{$x$}\colorbox{#bbf7d0}{$+2$})(\colorbox{#fef08a}{$\square x^2$}+\square x+\colorbox{#bbf7d0}{$\square$})" block />
                </div>
                <p className="text-sm text-slate-600"><span className="rounded bg-yellow-200 px-1">黃色部分相乘</span>，先配出 <Latex math="x^3" /> 項；<span className="rounded bg-green-200 px-1">綠色部分相乘</span>，配出常數項。</p>
                <div className="space-y-2">
                  <p><strong>① 看 <Latex math="x^3" /> 項：</strong><Latex math="x" /> 乘甚麼才得到 <Latex math="2x^3" />？是 <Latex math="2x^2" />，所以第一格填 <Latex math="2" />。</p>
                  <p><strong>② 看常數項：</strong><Latex math="2" /> 乘甚麼才得到 <Latex math="6" />？是 <Latex math="3" />，所以最後一格填 <Latex math="3" />。</p>
                </div>
                <p>現在只剩中間一格：</p>
                <div className="bg-white rounded-lg p-2 overflow-x-auto">
                  <Latex math="(\colorbox{#bae6fd}{$x$}\colorbox{#fbcfe8}{$+2$})(2x^2+\colorbox{#fbcfe8}{$\square x$}+\colorbox{#bae6fd}{$3$})" block />
                </div>
                <p className="text-sm text-slate-600"><span className="rounded bg-sky-200 px-1">淺藍配對</span>：<Latex math="x" /> 和 <Latex math="3" />；<span className="rounded bg-pink-200 px-1">粉紅配對</span>：<Latex math="+2" /> 和 <Latex math="\square x" />。兩組相乘後相加，便得到 <Latex math="x" /> 項。</p>
                <p><strong>③ 看 <Latex math="x" /> 項：</strong>展開後，<Latex math="x" /> 項由 <Latex math="x\times 3" /> 和 <Latex math="2\times(\square x)" /> 相加而成，要得到 <Latex math="-11x" />。</p>
                <p>把兩組配對所得的 <Latex math="x" /> 項相加：</p>
                <Latex math="\begin{aligned} 3x+2(\square x) &= -11x \\ 2(\square x) &= -14x \\ \square x &= -7x \\ \square &= -7 \end{aligned}" block />
                <p>所以中間一格填 <Latex math="-7" />，二次因式就是 <Latex math="2x^2-7x+3" />。</p>
                <div className="bg-white rounded-lg p-2 overflow-x-auto">
                  <Latex math="f(x)=(x+2)\colorbox{#fef08a}{$(2x^2-7x+3)$}" block />
                </div>
                <p><strong>看看這個二次因式能否再分解：</strong><Latex math="2x^2-7x+3" /> 可以分解為 <Latex math="(2x-1)(x-3)" />。</p>
                <p className="rounded-lg bg-white p-3 text-black font-bold">∴ <Latex math="f(x)=(x+2)\colorbox{#fef08a}{$(2x-1)(x-3)$}" /></p>
                <p className="text-sm text-slate-600">二次因式不一定能再分解成有理數係數的一次因式；若沒有有理數根，就不能這樣分解。若題目要求求根，答案亦可能是無理數或虛數。</p>
                <div className="border-t border-blue-200 pt-3">
                  <p className="font-bold text-blue-800">方法 2：用長除式</p>
                  <p>用 <Latex math="x+2" /> 除 <Latex math="f(x)" />，商為 <Latex math="2x^2-7x+3" />（不展示步驟）。</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-teal-50 rounded-lg p-4 border border-teal-200 flex flex-wrap items-center justify-between gap-3">
            <p className="text-slate-700">以計算機程式去計出三次方程程式的解</p>
            <button
              type="button"
              onClick={() => setShowCalculator(true)}
              className="text-blue-700 hover:text-blue-900 underline font-bold"
            >
              前往計算機程式教學 →
            </button>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="hcf-lcm" title="多項式的 H.C.F. 及 L.C.M." num={6} color="blue" activeSub={activeSub} sectionRef={s6}>
        <HCFLCMNotes embedded />
      </CollapsibleSection>
    </>
  );
};

// ========================================
// CH3 函數 f(x) (F4)
// ========================================
export const FunctionNotes = ({ activeSub }) => {
  const s1 = useRef(null), s2 = useRef(null), s3 = useRef(null), s4 = useRef(null), s5 = useRef(null), s6 = useRef(null);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-l-4 border-indigo-500">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">CH3 函數 f(x)</h1>
      </div>

      <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-6">
        <p className="text-slate-700 font-bold mb-2">要懂得解讀 f(x)：代入法</p>
        <p className="text-slate-700 mb-1"><span className="font-bold">F1：</span>代 x=2 進 <Latex math="x^2+2" /></p>
        <p className="text-slate-700 mb-1"><span className="font-bold">高中：</span><Latex math="f(x) = x^2+2" />，計算 <Latex math="f(2)" /> ← 代 x=2</p>
        <p className="text-sm text-slate-600">e.g. <Latex math="f(x)" />、<Latex math="g(x)" />、<Latex math="h(x)" />... 不同的英文字代表不同的算式</p>
      </div>

      <CollapsibleSection id="basic-sub" title="計算函數" num={1} color="indigo" activeSub={activeSub} sectionRef={s1}>
        <div className="space-y-4">
          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
            <p className="text-sm text-green-700 mb-2">題目：<Latex math="f(x) = 5x − 1" />，求 <Latex math="f(2)" /> 和 <Latex math="2f(3)" /></p>
            <div className="bg-white rounded-lg p-3 space-y-2 text-sm">
              <div>
                <span className="text-blue-600 font-bold">答案：</span>
                <Latex math="f(2) = 5(2) − 1 = 9" />
              </div>
              <div className="pl-12">
                <Latex math="2f(3) = 2[5(3) − 1] = 2 \times 14 = 28" />
                <span className="text-slate-500 ml-2">← 2×f(3)</span>
              </div>
              <p className="text-red-500 font-bold mt-1">必須寫在計算什麼</p>
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <p className="text-sm text-green-700 mb-2">題目：<Latex math="h(x) = 2x + 1" />，求 <Latex math="[h(3)]^2" /></p>
            <div className="bg-white rounded-lg p-3 text-sm">
              <span className="text-blue-600 font-bold">答案：</span>
              <Latex math="[h(3)]^2 = [2(3)+1]^2 = 7^2 = 49" />
              <p className="text-red-500 mt-2">先計 h(3)，再全式 2 次方</p>
            </div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-green-700 mb-2">題目：<Latex math="f(x) = \frac{2}{x+3}" />，<Latex math="g(x) = x^2 + 3" />，求 <Latex math="f(2) \cdot g(−2)" /></p>
            <div className="bg-white rounded-lg p-3 text-sm">
              <span className="text-blue-600 font-bold">答案：</span>
              <Latex math="f(2) \cdot g(−2) = \left[\frac{2}{2+3}\right] \cdot \left[(−2)^2 + 3\right] = \frac{2}{5} \times 7 = \frac{14}{5}" />
            </div>
          </div>
          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <p className="text-sm text-green-700 mb-2">題目：考慮 <Latex math="H(x) = \frac{x+1}{x}" />，其中 <Latex math="x \neq 0" /></p>
            <p className="text-slate-800 mb-2">(a) 求 <Latex math="H(2)" /> 和 <Latex math="H\!\left(\frac{1}{2}\right)" /> 的值 &nbsp; (b) 求 <Latex math="H\!\left(\frac{1}{2}\right) \div H(2)" /> 的值</p>
            <div className="bg-white rounded-lg p-3 text-sm space-y-2">
              <div className="flex w-full flex-wrap items-center gap-x-8 gap-y-2 text-lg">
                <span className="text-blue-600 font-bold">a. </span>
                <Latex math="H(2) = \frac{2+1}{2} = \frac{3}{2}" />
                <Latex math="H\!\left(\frac{1}{2}\right) = \frac{\frac{1}{2}+1}{\frac{1}{2}} = \frac{1.5}{0.5} = 3" />
              </div>
              <div className="border-t pt-2 flex items-center text-lg">
                <span className="text-blue-600 font-bold">b. </span>
                <span className="ml-8"><Latex math="H\!\left(\frac{1}{2}\right) \div H(2) = 3 \div \frac{3}{2} = 2" /></span>
              </div>
              <p className="text-green-600 text-xs mt-1">→ <span className="bg-yellow-200 px-1 rounded">分別代入之前成果</span></p>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="find-unknown" title="用 f(x) 找未知數" num={2} color="purple" activeSub={activeSub} sectionRef={s2}>
        <div className="space-y-4">
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="text-slate-800 mb-3 space-y-1">
              <p>16. 考慮 <Latex math="g(x) = 2x^2 + ax" />，其中 <Latex math="a" /> 是一個常數，且 <Latex math="g(−1) = 1" />，</p>
              <div className="ml-4">
                <p>(a) 求 <Latex math="a" /> 的值。</p>
                <p>(b) 若 <Latex math="g(t)" /> <Latex math="= 6" />，求 <Latex math="t" /> 的值。</p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-3 mb-3">
              <p className="text-blue-600 font-bold text-sm mb-2">答案：</p>
              <p className="text-sm font-bold text-black mb-2">a. 代 <Latex math="x=-1" />：</p>
              <div className="text-sm space-y-1 ml-4">
                <div className="grid grid-cols-[8rem_auto_auto_1fr] items-center gap-x-2">
                  <span className="justify-self-end"><Latex math="2(−1)^2 + a(−1)" /></span>
                  <Latex math="=" />
                  <Latex math="1" />
                  <span className="text-red-500 whitespace-nowrap">← 利用方程計算 a 值</span>
                </div>
                <div className="grid grid-cols-[8rem_auto_auto_1fr] items-center gap-x-2">
                  <span className="justify-self-end"><Latex math="2 − a" /></span>
                  <Latex math="=" />
                  <Latex math="1" />
                </div>
                <div className="grid grid-cols-[8rem_auto_auto_1fr] items-center gap-x-2">
                  <span className="justify-self-end"><Latex math="a" /></span>
                  <Latex math="=" />
                  <Latex math="1" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-3">
              <p className="text-blue-600 font-bold text-sm mb-2">答案：</p>
              <div className="relative ml-4 mb-2 grid grid-cols-[8rem_auto_auto_1fr] items-center gap-x-2 text-sm text-black">
                <span className="absolute -left-4 font-bold">b.</span>
                <span className="justify-self-end"><Latex math="g(x)" /></span>
                <Latex math="=" />
                <Latex math="2x^2 + (1)x" />
              </div>
              <div className="text-sm space-y-1 ml-4">
                <div className="grid grid-cols-[8rem_auto_auto_1fr] items-center gap-x-2">
                  <span className="justify-self-end"><Latex math="g(t)" /></span>
                  <Latex math="=" />
                  <Latex math="2t^2 + t" />
                  <span className="text-red-500">← 按 x 位置代 t</span>
                  <span className="justify-self-end"><Latex math="g(t)" /></span>
                  <Latex math="=" />
                  <Latex math="6" />
                  <span />
                  <span className="justify-self-end"><Latex math="2t^2 + t" /></span>
                  <Latex math="=" />
                  <Latex math="6" />
                  <span className="text-red-500">← 2次方程需用 FMLA 01</span>
                  <span className="justify-self-end"><Latex math="0" /></span>
                  <Latex math="=" />
                  <Latex math="2t^2 + t − 6" />
                  <span className="text-red-500">← 先轉一般式，才 FMLA 01</span>
                </div>
                <div className="grid grid-cols-[8rem_auto_auto_1fr] items-center gap-x-2 mt-2">
                  <span className="justify-self-end"><Latex math="t" /></span>
                  <Latex math="=" />
                  <Latex math="1.5\text{ 或 }-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="quadratic-graph" title="二次函數圖像" num={3} color="green" activeSub={activeSub} sectionRef={s3}>
        <div className="space-y-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <QuadraticGraphReference />
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-800 mb-3">📝 一般式：<Latex math="y = ax^2 + bx + c" /></h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-green-200 bg-white p-4">
                <p className="mb-3 font-bold text-green-700"><Latex math="a" />：開口方向</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col items-center rounded-lg border border-green-200 p-4 text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="mb-2 h-16 w-16">
                      <line x1="10" y1="50" x2="90" y2="50" stroke="#94a3b8" strokeWidth="2" />
                      <polyline points="86,46 90,50 86,54" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <line x1="50" y1="10" x2="50" y2="90" stroke="#94a3b8" strokeWidth="2" />
                      <polyline points="46,14 50,10 54,14" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M 20 20 Q 50 100 80 20" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                    <p className="font-bold text-green-700"><Latex math="a > 0" /></p>
                    <p className="text-sm text-slate-600">開口<span className="font-bold text-green-600">向上</span>（+ve）</p>
                  </div>
                  <div className="flex flex-col items-center rounded-lg border border-red-200 p-4 text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="mb-2 h-16 w-16">
                      <line x1="10" y1="50" x2="90" y2="50" stroke="#94a3b8" strokeWidth="2" />
                      <polyline points="86,46 90,50 86,54" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <line x1="50" y1="10" x2="50" y2="90" stroke="#94a3b8" strokeWidth="2" />
                      <polyline points="46,14 50,10 54,14" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M 20 80 Q 50 0 80 80" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                    <p className="font-bold text-red-700"><Latex math="a < 0" /></p>
                    <p className="text-sm text-slate-600">開口<span className="font-bold text-red-600">向下</span>（-ve）</p>
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                <h4 className="mb-3 font-bold text-blue-700"><Latex math="c" />：<Latex math="y" /> 截距</h4>
                <p className="mb-2 text-sm text-slate-600">（圖像與 <Latex math="y" /> 軸相交的位置）</p>
                <div className="space-y-2 text-sm">
                  <p>在 <Latex math="x" /> 軸之<span className="font-bold text-red-600">下</span> → <Latex math="c < 0" /></p>
                  <p>在 <Latex math="x" /> 軸之<span className="font-bold text-green-600">上</span> → <Latex math="c > 0" /></p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="mb-3 font-bold text-amber-800"><Latex math="b" />：利用對稱軸判斷正負</p>
              <p className="mb-3 text-sm leading-relaxed text-slate-700">
                對稱軸為 <Latex math="x=-\frac{b}{2a}" />。先看 <Latex math="a" /> 的正負，再看對稱軸在 <Latex math="y" /> 軸哪一側：
              </p>
              <div className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                <p className="rounded-md bg-white p-2"><Latex math="a>0" />：對稱軸在右方 → <Latex math="b<0" />；在左方 → <Latex math="b>0" />。</p>
                <p className="rounded-md bg-white p-2"><Latex math="a<0" />：對稱軸在右方 → <Latex math="b>0" />；在左方 → <Latex math="b<0" />。</p>
              </div>
            </div>
            <div className="rounded-lg border border-violet-200 bg-violet-50 p-4">
              <p className="mb-3 font-bold text-violet-700">例：從圖像判斷 <Latex math="a" />、<Latex math="b" />、<Latex math="c" /> 的正負</p>
              <p className="mb-3 text-sm text-slate-700">
                二次函數 <Latex math="y=ax^2+bx+c" /> 的圖像如下，判斷 <Latex math="a" />、<Latex math="b" />、<Latex math="c" /> 的正負。
              </p>
              <div className="grid items-center gap-4 rounded-lg border border-violet-100 bg-white p-3 sm:grid-cols-[minmax(220px,0.7fr)_minmax(0,1.3fr)]">
                <svg viewBox="0 0 250 180" className="mx-auto w-full max-w-[280px]" role="img" aria-label="開口向上、對稱軸在 y 軸右方、y 截距在 x 軸上方的二次函數圖像">
                  <line x1="20" y1="105" x2="230" y2="105" stroke="#64748b" strokeWidth="1.5" />
                  <polyline points="225,101 230,105 225,109" fill="none" stroke="#64748b" strokeWidth="1.5" />
                  <line x1="55" y1="165" x2="55" y2="18" stroke="#64748b" strokeWidth="1.5" />
                  <polyline points="51,23 55,18 59,23" fill="none" stroke="#64748b" strokeWidth="1.5" />
                  <line x1="132" y1="40" x2="132" y2="160" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="5 4" />
                  <path d="M 30 20 Q 132 270 234 20" fill="none" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="55" cy="74" r="3.5" fill="#2563eb" />
                  <text x="235" y="110" fontSize="13" fill="#475569">x</text>
                  <text x="60" y="20" fontSize="13" fill="#475569">y</text>
                  <text x="43" y="101" fontSize="12" fill="#475569">O</text>
                </svg>
                <div className="space-y-3 text-sm text-slate-700">
                  <div>
                    <p className="font-bold text-violet-800">判斷 <Latex math="a" /></p>
                    <p>圖像開口向上，所以 <Latex math="a>0" />。</p>
                  </div>
                  <div>
                    <p className="font-bold text-violet-800">判斷 <Latex math="b" /></p>
                    <p>對稱軸在 <Latex math="y" /> 軸右方，所以 <Latex math="-\frac{b}{2a}>0" />。由於 <Latex math="a>0" />，可得 <Latex math="b<0" />。</p>
                  </div>
                  <div>
                    <p className="font-bold text-violet-800">判斷 <Latex math="c" /></p>
                    <p><Latex math="c" /> 是圖像與 <Latex math="y" /> 軸交點的 <Latex math="y" /> 坐標。交點在 <Latex math="x" /> 軸上方，所以 <Latex math="c>0" />。</p>
                  </div>
                  <p className="rounded-md bg-green-50 p-2 font-bold text-green-800">因此 <Latex math="a>0,\ b<0,\ c>0" />。</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <h3 className="font-bold text-amber-800 mb-2">📌 例子</h3>
            <div className="bg-white rounded-lg p-3 text-sm">
              <div className="mb-3 text-center">
                <p className="mb-2">考慮以下二次函數：</p>
                <Latex math="y = −5x^2 + 2x + 3" block />
                <p className="mt-2">從一般式 y = ax² + bx + c 可知，a = −5、b = 2、c = 3。</p>
              </div>
              <div className="grid gap-2 sm:grid-cols-[auto_1fr] sm:gap-x-4">
                <p className="font-bold text-red-700">開口方向</p>
                <p><Latex math="a=-5<0" />，開口向下（∩）</p>

                <p className="font-bold text-indigo-700">對稱軸</p>
                <div className="grid gap-4 sm:grid-cols-[0.8fr_1.2fr]">
                  <Latex math="\begin{aligned} x &= -\frac{b}{2a} \\ &= -\frac{2}{2(-5)} \\ &= \frac{1}{5} \end{aligned}" block left />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="font-bold text-green-700"><Latex math="x" /> 截距</p>
                      <p>令 <Latex math="y=0" />，解方程：</p>
                      <Latex math="\begin{aligned} -5x^2+2x+3 &= 0 \\ (5x+3)(x-1) &= 0 \\ x &= -\frac{3}{5}\text{ 或 }1 \end{aligned}" block left />
                    </div>
                    <div>
                      <p className="font-bold text-blue-700"><Latex math="y" /> 截距</p>
                      <p>一般式 <Latex math="y=ax^2+bx+c" /> 中，常數項 <Latex math="c=3" />，所以 <Latex math="y" /> 截距是 <Latex math="3" />。</p>
                    </div>
                  </div>
                </div>

                <p className="font-bold text-amber-700">頂點坐標</p>
                <div>
                  <p>由對稱軸得 <Latex math="x=\frac{1}{5}" />，代入原式求 <Latex math="y" />：</p>
                  <Latex math="\begin{aligned} y &= -5\left(\frac{1}{5}\right)^2+2\left(\frac{1}{5}\right)+3 \\ &= -\frac{1}{5}+\frac{2}{5}+3 \\ &= \frac{16}{5} \end{aligned}" block left />
                  <p>所以頂點坐標是 <Latex math="\left(\frac{1}{5},\frac{16}{5}\right)" />。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="quadratic-extrema" title="頂點式" num={4} color="violet" activeSub={activeSub} sectionRef={s4}>
        <div className="space-y-4">
          <div className="rounded-lg border border-violet-200 bg-violet-50 p-4">
            <h3 className="mb-2 font-bold text-violet-800">頂點式有什麼用？</h3>
            <p className="mb-3 text-sm text-slate-700">
              二次函數寫成頂點式 <Latex math="y=a(x-\textcolor{#2563eb}{h})^2+\textcolor{#dc2626}{k}" />（<Latex math="a\ne0" />）後，可以直接看出以下三項：
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
              <li><span className="font-bold">極小/極大值：</span><Latex math="\textcolor{#dc2626}{k}" /> 就是極值；<Latex math="a>0" /> 時是極小值，<Latex math="a<0" /> 時是極大值。</li>
              <li><span className="font-bold">對稱軸：</span>藍色部分給出對稱軸 <Latex math="x=\textcolor{#2563eb}{h}" />。</li>
              <li>
                <span className="font-bold">頂點坐標：</span>
                <Latex math="(\textcolor{#2563eb}{h},\textcolor{#dc2626}{k})" />
              </li>
            </ol>
          </div>

          <div className="rounded-lg border border-violet-200 bg-white p-4">
            <h3 className="mb-2 font-bold text-violet-800">例一：先整理成頂點式，再找出 h, k</h3>
            <Latex math="\begin{aligned} y &= \textcolor{#dc2626}{3}-4(x-\textcolor{#2563eb}{1})^2 \\ &= -4(x-\textcolor{#2563eb}{1})^2+\textcolor{#dc2626}{3} \end{aligned}" block left />
            <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
              <li><span className="font-bold">極小/極大值：</span><Latex math="a<0" />，所以有極大值；極大值是 <Latex math="\textcolor{#dc2626}{3}" />。</li>
              <li><span className="font-bold">對稱軸：</span><Latex math="x=\textcolor{#2563eb}{1}" />。</li>
              <li><span className="font-bold">頂點坐標：</span><Latex math="(\textcolor{#2563eb}{1},\textcolor{#dc2626}{3})" />。</li>
            </ol>
          </div>

          <div className="rounded-lg border border-violet-200 bg-white p-4">
            <h3 className="mb-2 font-bold text-violet-800">例二：括號內是加數時，留意 <Latex math="h" /> 的正負</h3>
            <Latex math="\begin{aligned} y &= 2(x+\textcolor{#2563eb}{1})^2\textcolor{#dc2626}{-4} \\ &= 2(x-\textcolor{#2563eb}{(-1)})^2\textcolor{#dc2626}{-4} \end{aligned}" block left />
            <p className="mb-2 text-sm text-slate-700">因為 <Latex math="x+1=x-(-1)" />，括號內要寫成減去 <Latex math="-1" /> 才能看出對稱軸的位置。</p>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
              <li><span className="font-bold">極小/極大值：</span><Latex math="a>0" />，所以有極小值；極小值是 <Latex math="\textcolor{#dc2626}{-4}" />。</li>
              <li><span className="font-bold">對稱軸：</span><Latex math="x=\textcolor{#2563eb}{-1}" />。</li>
              <li><span className="font-bold">頂點坐標：</span><Latex math="(\textcolor{#2563eb}{-1},\textcolor{#dc2626}{-4})" />。</li>
            </ol>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="coordinates" title="通過一點測試" num={5} color="blue" activeSub={activeSub} sectionRef={s5}>
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-green-700 mb-2">例：檢查 <Latex math="y=x^2-4x" /> 的圖像是否通過點 <Latex math="(1, -3)" /> → <span className="text-red-500">代 <Latex math="x=1,\ y=-3" /></span></p>
            <div className="rounded-lg bg-blue-50 p-3 text-sm text-slate-700">
              <p><Latex math="\text{左方}=y=-3" />，<Latex math="\text{右方}=x^2-4x=1^2-4(1)=-3" /></p>
              <p className="mt-1 font-bold text-green-700">左方 = 右方，因此 <Latex math="(1, -3)" /> 在二次函數圖像上 ✓</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
              <div className="bg-green-50 p-3 rounded-lg text-center">
                <p className="font-bold text-green-700 mb-1">穿過 ✓</p>
                <p>左方 = 右方</p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg text-center">
                <p className="font-bold text-red-700 mb-1">不穿過 ✗</p>
                <p>左方 ≠ 右方</p>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="completing-square" title="配方法" num={6} color="indigo" activeSub={activeSub} sectionRef={s6}>
        <div className="space-y-4">
          <p className="text-sm text-slate-700">
            <span className="block text-base font-bold text-indigo-800">配方法的重要用途：求二次函數圖像的頂點。</span>
            若題目要求用配方法求頂點，先把二次函數配成頂點形式，再由括號內的式和括號外的常數項找出頂點坐標。
          </p>

          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
            <h3 className="font-bold text-indigo-800 mb-2">配方法公式</h3>
            <p className="text-slate-700 mb-2">加上再減去 <Latex math="\left(\frac{b}{2}\right)^2" />，將前三項配成完全平方式：</p>
            <Latex math="\begin{aligned} x^2+bx &= x^2+bx+\left(\frac{b}{2}\right)^2-\left(\frac{b}{2}\right)^2 \\ &= \left(x+\frac{b}{2}\right)^2-\left(\frac{b}{2}\right)^2 \end{aligned}" block left />
            <p className="mt-3 inline-block rounded-full bg-yellow-100 px-3 py-1 font-semibold text-amber-800">
              口訣：除 2，再平方
            </p>
          </div>

          <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="min-w-0 rounded-lg border border-blue-200 bg-blue-50 p-4">
              <div className="mb-3">
                <span className="mr-2 rounded-full bg-blue-600 px-2.5 py-1 text-xs font-bold text-white">例 1</span>
                <span className="font-semibold text-blue-900">當 <Latex math="x^2" /> 項的係數是 1</span>
              </div>
              <p className="mb-3 text-sm text-slate-700">用配方法將 <Latex math="y=x^2+6x+5" /> 配成完全平方式：</p>
              <ol className="mb-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
                <li>取 <Latex math="x" /> 項係數的一半：<Latex math="\frac{6}{2}=3" /></li>
                <li>將這個一半平方，並同時加上和減去平方值：<Latex math="\left(\frac{6}{2}\right)^2=9" /></li>
                <li>將前三項配成完全平方式，再合併常數項。</li>
              </ol>
              <div className="mt-3 rounded-2xl border border-slate-300 bg-white px-4 py-5 text-lg font-bold text-slate-950 sm:px-5 sm:text-xl lg:mt-8">
                <p className="mb-4 text-base font-bold sm:text-lg">用配方法完成</p>
                <div className="w-full space-y-1 whitespace-nowrap">
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span className="text-right"><Latex math="y" /></span>
                    <Latex math="=" />
                    <span><Latex math="x^2+6x+5" /></span>
                  </div>
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span />
                    <Latex math="=" />
                    <span><span className="rounded-sm bg-red-300 px-1"><Latex math="x^2" /></span><span className="rounded-sm bg-yellow-300 px-1"><Latex math="+6x" /></span><Latex math="+" /><span className="inline-flex align-middle items-center rounded-sm bg-green-300 px-1"><Latex math="\left(\frac{6}{2}\right)^2" /></span><Latex math="-" /><span className="inline-flex align-middle items-center rounded-sm bg-cyan-300 px-1"><Latex math="\left(\frac{6}{2}\right)^2" /></span><Latex math="+5" /></span>
                  </div>
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span />
                    <Latex math="=" />
                    <Latex math="(x^2+6x+9)-9+5" />
                  </div>
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span />
                    <Latex math="=" />
                    <Latex math="(x+3)^2-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-lg border border-purple-200 bg-purple-50 p-4">
              <div className="mb-3">
                <span className="mr-2 rounded-full bg-purple-600 px-2.5 py-1 text-xs font-bold text-white">例 2</span>
                <span className="font-semibold text-purple-900">當 <Latex math="x^2" /> 項的係數不是 1</span>
              </div>
              <p className="mb-3 text-sm text-slate-700">用配方法將 <Latex math="y=2x^2-8x+3" /> 配成完全平方式：</p>
              <ol className="mb-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
                <li>從 <Latex math="x^2" /> 項和 <Latex math="x" /> 項提出公因數 2。</li>
                <li>取括號內 <Latex math="x" /> 項係數的一半再平方：<Latex math="\left(\frac{-4}{2}\right)^2=4" />；在括號內加 4，再減 4。</li>
                <li>將前三項配成完全平方式，再把 2 乘以括號內的 <Latex math="-4" />，並合併常數項。</li>
              </ol>
              <div className="mt-3 rounded-2xl border border-slate-300 bg-white px-4 py-5 text-lg font-bold text-slate-950 sm:px-5 sm:text-xl">
                <p className="mb-4 text-base font-bold sm:text-lg">用配方法求頂點</p>
                <div className="w-full space-y-1 whitespace-nowrap">
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span className="text-right"><Latex math="y" /></span>
                    <Latex math="=" />
                    <span><Latex math="2" /><span className="rounded-sm bg-red-300 px-1"><Latex math="x^2" /></span><span className="rounded-sm bg-yellow-300 px-1"><Latex math="-8x" /></span><Latex math="+3" /></span>
                  </div>
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span />
                    <Latex math="=" />
                    <span><Latex math="2(" /><span className="rounded-sm bg-red-300 px-1"><Latex math="x^2" /></span><span className="rounded-sm bg-yellow-300 px-1"><Latex math="-4x" /></span><Latex math=")+3" /></span>
                  </div>
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span />
                    <Latex math="=" />
                    <span><Latex math="2(" /><span className="rounded-sm bg-red-300 px-1"><Latex math="x^2" /></span><span className="rounded-sm bg-yellow-300 px-1"><Latex math="-4x" /></span><Latex math="+" /><span className="inline-flex align-middle items-center rounded-sm bg-green-300 px-1"><Latex math="\left(\frac{-4}{2}\right)^2" /></span><Latex math="-" /><span className="inline-flex align-middle items-center rounded-sm bg-cyan-300 px-1"><Latex math="\left(\frac{-4}{2}\right)^2" /></span><Latex math=")+3" /></span>
                  </div>
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span />
                    <Latex math="=" />
                    <span><Latex math="2[(x-2)^2-" /><span className="inline-flex align-middle items-center rounded-sm bg-cyan-300 px-1"><Latex math="(-2)^2" /></span><Latex math="]+3" /></span>
                  </div>
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span />
                    <Latex math="=" />
                    <Latex math="2(x-2)^2-8+3" />
                  </div>
                  <div className="grid min-w-0 grid-cols-[1.25rem_1rem_minmax(0,1fr)] items-start gap-x-1">
                    <span />
                    <Latex math="=" />
                    <Latex math="2(x-2)^2-5" />
                  </div>
                </div>
                <p className="mt-4 text-lg font-extrabold sm:text-xl">
                  頂點 <Latex math="(2,-5)" />
                </p>
              </div>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                <p>頂點的 <Latex math="x" /> 坐標：令括號內的式等於 0，即 <Latex math="x-2=0" />，得 <Latex math="x=2" />。</p>
                <p>頂點的 <Latex math="y" /> 坐標：括號外的常數項是 <Latex math="-5" />，所以 <Latex math="y=-5" />。</p>
              </div>
            </div>
          </div>

          <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
            溫習提示：配方法的步驟容易忘記。求頂點時，記緊先完成配方，再令括號內的式等於 0 求 <Latex math="x" /> 坐標，並從括號外的常數項讀出 <Latex math="y" /> 坐標。
          </p>
        </div>
      </CollapsibleSection>
    </>
  );
};

// ========================================
// CH5 直線方程 (F4)
// ========================================
export const StraightLineEquationNotes = ({ activeSub }) => {
  const s1 = useRef(null), s2 = useRef(null), s3 = useRef(null);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-l-4 border-blue-500">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">CH5 直線方程</h1>
        <p className="text-slate-600">掌握點斜式、斜截式、直線一般式及交點計算</p>
      </div>

      <CollapsibleSection id="find-equation" title="求直線方程的方法" num={1} color="blue" activeSub={activeSub} sectionRef={s1}>
        <div className="space-y-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-bold text-blue-800 mb-3">1.1 已知一點和斜率</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-blue-100">
                <p className="text-xs text-slate-400 mb-2">公式</p>
                <Latex math="y - y_1 = m(x - x_1)" block />
                <p className="text-sm text-slate-600 mt-2">代入已知的一點坐標和斜率 <Latex math="m" />。</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-100">
                <p className="text-sm font-semibold text-slate-600 mb-2">
                  例：已知直線通過 A (<span className="text-blue-600">3</span>, <span className="text-green-600">7</span>)，直線的斜率是 <span className="text-red-600">2</span>，求直線方程。
                </p>
                <p className="text-sm text-slate-600 mt-2">展開括號並整理：</p>
                <Latex math="\begin{aligned} y - \textcolor{green}{7} &= \textcolor{red}{2}(x - \textcolor{blue}{3}) \\ y - 7 &= 2x - 6 \\ y &= 2x + 1 \end{aligned}" block />
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-800 mb-3">1.2 已知斜率和 y 截距</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-green-100">
                <p className="text-xs text-slate-400 mb-2">公式</p>
                <Latex math="y = mx + c" block />
                <p className="text-sm text-slate-600 mt-2"><Latex math="m" /> 是斜率，<Latex math="c" /> 是 y 截距。</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-green-100">
                <p className="text-sm font-semibold text-slate-600 mb-2">
                  例：已知直線的斜率是 <span className="text-red-600">2</span>，y 截距是 <span className="text-green-600">3</span>，求直線方程。
                </p>
                <Latex math="y = \textcolor{red}{2}x + \textcolor{green}{3}" block />
              </div>
            </div>
          </div>

          <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-200">
            <h3 className="font-bold text-cyan-800 mb-3">1.3 已知兩個坐標點</h3>
            <p className="text-slate-700 mb-2">
              如果題目沒有給斜率，只給直線上兩個不同坐標點 <Latex math="A\; (x_1, y_1)" /> 和 <Latex math="B\; (x_2, y_2)" />，就先求斜率。當 <Latex math="x_1 \ne x_2" />：
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-cyan-100">
                <p className="text-xs text-slate-400 mb-2">公式</p>
                <Latex math="m = \frac{y_2 - y_1}{x_2 - x_1}" block />
                <p className="text-sm text-slate-600 mt-2">求出 <Latex math="m" /> 後，代入點斜式求直線方程。</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-cyan-100">
                <p className="text-sm font-semibold text-slate-600 mb-2">
                  例：已知直線通過 A (<span className="text-blue-600">1</span>, <span className="text-green-600">2</span>) 和 B (<span className="text-blue-600">3</span>, <span className="text-green-600">6</span>)，求直線方程。
                </p>
                <Latex math="m = \frac{\textcolor{green}{6} - \textcolor{green}{2}}{\textcolor{blue}{3} - \textcolor{blue}{1}} = \textcolor{red}{2}" block />
                <p className="text-sm text-slate-600 mt-2">代入點斜式，展開括號並整理：</p>
                <Latex math="\begin{aligned} y - \textcolor{green}{2} &= \textcolor{red}{2}(x - \textcolor{blue}{1}) \\ y - 2 &= 2x - 2 \\ y &= 2x \end{aligned}" block />
              </div>
            </div>
            <p className="text-sm text-rose-700 mt-3">
              如果 <Latex math="x_1 = x_2" />，直接寫直線方程 <Latex math="x = x_1" />；這種情況沒有斜率，不用套上面的分式。
            </p>
          </div>

          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
            <h3 className="font-bold text-indigo-800 mb-3">1.4 斜率和角度（傾角）</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-indigo-100">
                <p className="text-xs text-slate-400 mb-2">公式</p>
                <Latex math="m = \tan \theta" block />
                <p className="text-sm text-slate-600 mt-2">
                  <Latex math="\theta" /> 是直線和正 <Latex math="x" /> 軸之間的角度，從正 <Latex math="x" /> 軸逆時針量度。
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-indigo-100">
                <p className="text-sm font-semibold text-slate-600 mb-2">例：已知直線的傾角是 <span className="text-orange-600">135°</span>，求直線的斜率。</p>
                <Latex math="m = \tan \textcolor{#ea580c}{135^\circ} = \textcolor{#dc2626}{-1}" block />
                <p className="text-sm text-slate-600">計算機角度模式選 DEG。</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-5 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-2">公式選用總結</h3>
            <p className="text-sm text-slate-600 mb-4">先看題目給了甚麼資料，再選最直接的公式代入計算。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left border-collapse text-sm text-slate-800">
                <thead>
                  <tr className="border-b border-slate-300">
                    <th className="p-3 bg-blue-50 font-bold">題目已知</th>
                    <th className="p-3 bg-blue-50 font-bold">使用公式</th>
                    <th className="p-3 bg-blue-50 font-bold">做法</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200">
                    <td className="p-3"><span className="font-bold text-red-600">一點坐標</span>、<span className="font-bold text-red-600">斜率</span></td>
                    <td className="p-3"><Latex math="y - y_1 = m(x - x_1)" /></td>
                    <td className="p-3">把已知點和斜率代入。</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="p-3"><span className="font-bold text-red-600">兩點坐標</span></td>
                    <td className="p-3"><Latex math="m = \dfrac{y_2 - y_1}{x_2 - x_1}" /></td>
                    <td className="p-3">先求斜率，再用上一行公式；若兩個 <Latex math="x" /> 坐標相同，寫 <Latex math="x = x_1" />。</td>
                  </tr>
                  <tr>
                    <td className="p-3"><span className="font-bold text-red-600">斜率</span>、<span className="font-bold text-red-600">y 截距</span></td>
                    <td className="p-3"><Latex math="y = mx + c" /></td>
                    <td className="p-3">斜率代入 <Latex math="m" />，y 截距代入 <Latex math="c" />。</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="general-form-line" title="直線一般式" num={2} color="green" activeSub={activeSub} sectionRef={s2}>
        <div className="space-y-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex flex-wrap items-center justify-start gap-x-3 gap-y-1 bg-white border border-green-200 rounded px-3 py-2 mb-3">
              <h3 className="font-bold text-green-800">直線一般式：</h3>
              <Latex math="Ax + By + C = 0" />
              <span className="text-sm text-slate-600">（<Latex math="A" />、<Latex math="B" /> 不可同時為 <Latex math="0" />）</span>
            </div>
            <div className="flex flex-wrap items-center justify-start gap-x-2 gap-y-1 bg-yellow-100 border border-yellow-300 rounded px-3 py-2 mb-3 text-red-600 font-bold">
              <span className="text-slate-800">* 可用來找：</span>
              <span className="text-lg"><Latex math="B \ne 0" /> 時，斜率 <Latex math="= −\frac{A}{B}" /></span>
            </div>
            <p className="text-slate-700 text-sm">亦可透過代 <span className="bg-pink-200 px-1 rounded text-pink-800"><Latex math="x = 0" /></span> / <span className="bg-green-200 px-1 rounded text-green-800"><Latex math="y = 0" /></span> 找 <span className="bg-pink-200 px-1 rounded text-pink-800">y截距</span> / <span className="bg-green-200 px-1 rounded text-green-800">x截距</span></p>
          </div>

          <div className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-600 mb-2">例子： <Latex math="−2x + 4y − 1 = 0" /></p>
            <div className="bg-yellow-50 border-4 border-yellow-300 rounded p-3 text-center mb-4">
              <span className="font-bold text-blue-700">斜率 <Latex math="= −\frac{A}{B} = −\left(\frac{−2}{4}\right)" /> <Latex math="= \frac{1}{2}" /></span>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-sm mt-3">
              <div className="border-4 border-green-400 bg-green-50 rounded-lg p-3">
                <p className="font-bold text-green-700 mb-2">代 <Latex math="y = 0" /> 找 x 截距 →</p>
                <div className="text-slate-700 text-center">
                  <Latex math="\begin{aligned} −2x + 4(0) − 1 &= 0 \\ −2x − 1 &= 0 \\ x &= −\frac{1}{2} \end{aligned}" block />
                </div>
                <p className="font-bold text-blue-700 mt-2 text-center">x截距：<Latex math="−\frac{1}{2}" /></p>
              </div>

              <div className="border-4 border-pink-300 bg-pink-50 rounded-lg p-3">
                <p className="font-bold text-green-700 mb-2">代 <Latex math="x = 0" /> 找 y 截距：</p>
                <div className="text-slate-700 text-center">
                  <Latex math="\begin{aligned} −2(0) + 4y − 1 &= 0 \\ 4y − 1 &= 0 \\ y &= \frac{1}{4} \end{aligned}" block />
                </div>
                <p className="font-bold text-blue-700 mt-2 text-center">y截距：<Latex math="\frac{1}{4}" /></p>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="intersection-lines" title="兩直線的交點" num={3} color="purple" activeSub={activeSub} sectionRef={s3}>
        <div className="space-y-4">
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <h3 className="font-bold text-purple-800 mb-3">利用計數機找交點</h3>
            <p className="text-slate-700 mb-3">兩直線的交點，可透過 <span className="bg-orange-500 text-white px-2 py-0.5 rounded font-mono text-xs">Prog</span> <span className="bg-gray-900 text-white px-2 py-0.5 rounded font-mono text-xs">1</span> 找（或需移至Prog1 樣式）</p>
            
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex flex-col items-center justify-center gap-4 mb-4">
              <div className="text-sm flex flex-col sm:flex-row items-center gap-4">
                <div>
                  <p><Latex math="L_1 : x + 2y − 5 = 0" /></p>
                  <p><Latex math="L_2 : x − y + 1 = 0" /></p>
                </div>
                <span className="font-bold text-xl">→</span>
                <div>
                  <Latex math="\begin{cases} \begin{aligned} x + 2y &= 5 \\ x − y &= −1 \end{aligned} \end{cases}" />
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 p-3 rounded-lg border border-red-200 text-sm text-slate-700 mt-3 flex items-start gap-2">
              <span className="font-bold text-red-600">⚠️</span>
              <div>
                <p>如 <span className="bg-orange-500 text-white px-1 py-0.5 rounded font-mono text-[10px]">Prog</span> <span className="bg-gray-900 text-white px-1 py-0.5 rounded font-mono text-[10px]">1</span> 出 <span className="text-red-600 font-bold">Maths Error</span>，</p>
                <p>則<span className="font-bold">沒有交點</span> / <span className="font-bold">無限交點</span>（看 <span className="text-green-700 font-bold">y截距</span> 是否一樣）</p>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>
    </>
  );
};

// ========================================
// CH6-7 指數函數與對數函數 (log) (F4)
// ========================================
export const LogFunctionNotes = ({ activeSub }) => {
  const s1 = useRef(null), s2 = useRef(null), s3 = useRef(null), s4 = useRef(null), s5 = useRef(null);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-l-4 border-purple-500">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">CH6-7 指數函數與對數函數 (log)</h1>
        <p className="text-slate-600">掌握指數與對數的轉換及運算法則</p>
      </div>

      <CollapsibleSection id="simplify-indices" title="簡化指數算式" num={1} color="blue" activeSub={activeSub} sectionRef={s1}>
        <div className="space-y-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-bold text-blue-800 mb-3">（初中只限整數次方 ／ 高中包括分數次方）</h3>
            <div className="grid md:grid-cols-2 gap-3 items-start">
              <div className="bg-white p-4 rounded-lg flex items-center gap-6 w-fit mx-auto md:mx-0 shadow-sm border border-slate-100">
                <div className="flex flex-col gap-3">
                  <Latex math="\sqrt[3]{x^4}" />
                  <Latex math="\sqrt{x}" />
                </div>
                <div className="flex flex-col gap-3 items-center">
                  <span className="font-bold text-slate-400">→</span>
                  <span className="font-bold text-slate-400">→</span>
                </div>
                <div className="flex flex-col gap-3">
                  <Latex math="x^{\frac{4}{3}}" />
                  <Latex math="x^{\frac{1}{2}}" />
                </div>
              </div>

              <div className="bg-white p-3 rounded-lg flex items-center gap-3 flex-wrap">
                <Latex math="\sqrt[5]{a^2 b^2}" />
                <span className="font-bold text-blue-500">→</span>
                <Latex math="(a^2 b^2)^{\frac{1}{5}}" />
                <span className="font-bold text-blue-500">→</span>
                <Latex math="a^{\frac{2}{5}} b^{\frac{2}{5}}" />
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="log-definition" title="log 的定義與對數性質" num={2} color="green" activeSub={activeSub} sectionRef={s2}>
        <div className="space-y-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h3 className="font-bold text-green-800 mb-2">📝 log 的定義</h3>
            <div className="bg-white p-4 rounded-lg flex flex-col gap-3">
              <div className="flex items-center gap-4">
                <span className="text-red-600 font-bold"><Latex math="\because 10^2 = 100" /></span>
                <span className="text-green-700 font-bold">← 指數形式（會考轉換）</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-slate-700 font-bold"><Latex math="\therefore \log_{10} 100 = 2" /></span>
                <span className="text-green-700 font-bold">← 對數形式</span>
              </div>
            </div>
            
            <p className="text-blue-700 font-bold mt-3">💡 常用對數，set做例子幫你想其他題</p>
            <p className="text-blue-700 font-bold mt-1">應記住： <Latex math="\log 10 = 1" /> ， <Latex math="\log 100 = 2" /> ， <Latex math="\log 1000 = 3" /></p>
          </div>

          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
            <h3 className="font-bold text-indigo-800 mb-3">📝 對數的性質</h3>
            <ul className="space-y-3 text-slate-700 list-decimal list-inside">
              <li><Latex math="\log_a 1 = 0 \quad \Rightarrow a^0 = 1" /></li>
              <li><Latex math="\log_a a = 1 \quad \Rightarrow \text{e.g. } \log_3 3 = 1" /></li>
              <li>
                <Latex math="\log_a MN = \log_a M + \log_a N" />
                <span className="text-red-500 font-bold ml-2">（乘數 → + ，合併/分拆 log）</span>
              </li>
              <li>
                <Latex math="\log_a \frac{M}{N} = \log_a M − \log_a N" />
                <span className="text-red-500 font-bold ml-2">（除數 → - ）</span>
              </li>
              <li>
                <Latex math="\log_a M^k = k \log_a M" />
                <span className="text-slate-500 ml-2">e.g. <Latex math="\log 10^3 \rightarrow 3\log 10" /></span>
              </li>
              <li>
                <div className="inline-flex items-center gap-2">
                  <Latex math="\log_a M = \frac{\log_b M}{\log_b a}" />
                  <span className="text-green-700 font-bold">換底公式</span>
                  <span className="text-slate-500">→ e.g. <Latex math="\log_{16} 5 \rightarrow \frac{\log_{10} 5}{\log_{10} 16}" /></span>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-4 border border-slate-200">
            <p className="text-sm text-slate-600 mb-2">例子：化簡</p>
            <MathDisplay latex={String.raw`
\begin{aligned}
\frac{\log \sqrt{x^5}}{\log \sqrt{x} + \log x} &= \frac{\log(x^5)^{\frac{1}{2}}}{\log x^{\frac{1}{2}} + \log x} \\
&= \frac{\frac{5}{2} \log x}{\log \left( x^{\frac{1}{2}} \cdot x^1 \right)} \\
&= \frac{\frac{5}{2} \log x}{\log x^{\frac{3}{2}}} \\
&= \frac{\frac{5}{2} \log x}{\frac{3}{2} \log x} \quad \leftarrow \frac{5}{2} \div \frac{3}{2} \\
&= \frac{5}{3}
\end{aligned}
            `} />
          </div>

          <div className="bg-white rounded-lg p-4 border border-slate-200">
            <p className="text-sm text-slate-600 mb-2">例子：已知 <Latex math="\log 2 = a" />, <Latex math="\log 3 = b" />，以 <Latex math="a" /> 和 <Latex math="b" /> 表達 <Latex math="\log 150" />。</p>
            <p className="text-sm text-red-600 font-bold mb-2">（關鍵：如何將 150 以 2, 3, 10 表示）</p>
            <MathDisplay latex={String.raw`
\begin{aligned}
\log 150 &= \log (15 \times 10) \quad \leftarrow (\neq \log 15 \times 10) \\
&= \log (3 \times 5 \times 10) \\
&= \log \left(3 \times \frac{10}{2} \times 10 \right) \quad \leftarrow \text{2, 3, 10 的組合} \\
&= \log 3 + \log 10 − \log 2 + \log 10 \quad \leftarrow \text{分拆 log} \\
&= b + 1 − a + 1 \\
&= 2 + b − a
\end{aligned}
            `} />
            <p className="text-sm text-red-600 font-bold mt-2">提示：</p>
            <ul className="text-sm text-red-600">
              <li><Latex math="5 \rightarrow \frac{10}{2}" /></li>
              <li><Latex math="50 \rightarrow \frac{100}{2}" /></li>
            </ul>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="log-graphs" title="對數函數圖像與線性關係 (DSE MC)" num={3} color="teal" activeSub={activeSub} sectionRef={s3}>
        <div className="space-y-6">
          {/* 對數函數基礎圖像特徵表 */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm text-slate-800">
                <thead>
                  <tr className="border-b border-slate-300">
                    <th className="p-3 bg-cyan-50/70 text-slate-800 font-bold border-r border-slate-300 w-28 text-center">
                      <Latex math="a" /> 的範圍
                    </th>
                    <th className="p-3 bg-cyan-50/70 text-slate-800 font-bold border-r border-slate-300 text-center">
                      <Latex math="a > 1" />
                    </th>
                    <th className="p-3 bg-cyan-50/70 text-slate-800 font-bold text-center">
                      <Latex math="0 < a < 1" />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {/* 圖像行 */}
                  <tr className="border-b border-slate-300">
                    <td className="p-3 bg-cyan-50/70 font-bold border-r border-slate-300 text-center align-middle">
                      <div><Latex math="y = \log_a x" /></div>
                      <div className="mt-1">的圖像</div>
                    </td>
                    <td className="p-3 border-r border-slate-300 bg-white align-middle">
                      <div className="flex justify-center py-2">
                        <svg viewBox="0 0 220 150" className="w-56 h-auto overflow-visible">
                          <defs>
                            <marker id="arrow-axis-teal1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                              <path d="M 0 2 L 8 5 L 0 8 z" fill="#1e293b" />
                            </marker>
                          </defs>
                          {/* x 軸 */}
                          <line x1="30" y1="105" x2="195" y2="105" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrow-axis-teal1)" />
                          <text x="202" y="109" fontSize="13" fontStyle="italic" fontFamily="sans-serif" fill="#1e293b">x</text>

                          {/* y 軸 */}
                          <line x1="55" y1="135" x2="55" y2="20" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrow-axis-teal1)" />
                          <text x="55" y="13" fontSize="13" fontStyle="italic" fontFamily="sans-serif" fill="#1e293b" textAnchor="middle">y</text>

                          {/* 原點 0 */}
                          <text x="45" y="117" fontSize="12" fontFamily="sans-serif" fill="#1e293b" textAnchor="end">0</text>

                          {/* 對數曲線 a > 1 (純數學對數/指數曲線，平滑無卡頓) */}
                          <path
                            d="M 63.6,145.0 L 64.3,142.3 L 65.2,139.7 L 66.0,137.0 L 67.0,134.3 L 68.0,131.7 L 69.2,129.0 L 70.4,126.3 L 71.7,123.7 L 73.2,121.0 L 74.8,118.3 L 76.5,115.7 L 78.4,113.0 L 80.4,110.3 L 82.6,107.7 L 85.0,105.0 L 86.8,103.1 L 88.7,101.2 L 90.8,99.4 L 92.9,97.5 L 95.2,95.6 L 97.7,93.7 L 100.2,91.9 L 103.0,90.0 L 105.9,88.1 L 108.9,86.2 L 112.2,84.4 L 115.6,82.5 L 119.3,80.6 L 123.2,78.7 L 127.3,76.8 L 131.7,75.0 L 136.3,73.1 L 141.2,71.2 L 146.4,69.3 L 152.0,67.5 L 157.8,65.6 L 164.0,63.7 L 170.6,61.8 L 177.6,60.0 L 185.0,58.1"
                            fill="none"
                            stroke="#10b981"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />

                          {/* 截距點 (1, 0) */}
                          <circle cx="85" cy="105" r="3" fill="#10b981" />
                          <text x="88" y="122" fontSize="11" fontFamily="sans-serif" fill="#1e293b">(1, 0)</text>
                        </svg>
                      </div>
                    </td>
                    <td className="p-3 bg-white align-middle">
                      <div className="flex justify-center py-2">
                        <svg viewBox="0 0 220 150" className="w-56 h-auto overflow-visible">
                          <defs>
                            <marker id="arrow-axis-teal2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                              <path d="M 0 2 L 8 5 L 0 8 z" fill="#1e293b" />
                            </marker>
                          </defs>
                          {/* x 軸 */}
                          <line x1="30" y1="105" x2="195" y2="105" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrow-axis-teal2)" />
                          <text x="202" y="109" fontSize="13" fontStyle="italic" fontFamily="sans-serif" fill="#1e293b">x</text>

                          {/* y 軸 */}
                          <line x1="55" y1="135" x2="55" y2="20" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrow-axis-teal2)" />
                          <text x="55" y="13" fontSize="13" fontStyle="italic" fontFamily="sans-serif" fill="#1e293b" textAnchor="middle">y</text>

                          {/* 原點 0 */}
                          <text x="45" y="117" fontSize="12" fontFamily="sans-serif" fill="#1e293b" textAnchor="end">0</text>

                          {/* 對數曲線 0 < a < 1 (純數學對數/指數曲線，平滑無卡頓) */}
                          <path
                            d="M 57.6,27.0 L 57.9,30.1 L 58.2,33.2 L 58.5,36.4 L 58.9,39.5 L 59.3,42.6 L 59.7,45.7 L 60.2,48.8 L 60.7,52.0 L 61.3,55.1 L 61.9,58.2 L 62.7,61.3 L 63.4,64.4 L 64.3,67.6 L 65.3,70.7 L 66.3,73.8 L 67.5,76.9 L 68.8,80.0 L 70.2,83.2 L 71.7,86.3 L 73.4,89.4 L 75.3,92.5 L 77.4,95.6 L 79.7,98.8 L 82.2,101.9 L 85.0,105.0 L 87.9,108.0 L 91.1,110.9 L 94.6,113.9 L 98.4,116.8 L 102.6,119.8 L 107.2,122.7 L 112.3,125.7 L 117.8,128.7 L 123.9,131.6 L 130.6,134.6 L 137.9,137.5 L 145.9,140.5 L 154.7,143.4 L 164.4,146.4 L 175.0,149.4"
                            fill="none"
                            stroke="#10b981"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />

                          {/* 截距點 (1, 0) */}
                          <circle cx="85" cy="105" r="3" fill="#10b981" />
                          <text x="88" y="98" fontSize="11" fontFamily="sans-serif" fill="#1e293b">(1, 0)</text>
                        </svg>
                      </div>
                    </td>
                  </tr>

                  {/* 共同特徵 */}
                  <tr className="border-b border-slate-300">
                    <td className="p-3 bg-cyan-50/70 font-bold border-r border-slate-300 text-center align-middle">
                      共同特徵
                    </td>
                    <td colSpan={2} className="p-4 bg-white">
                      <ol className="space-y-1.5 list-decimal list-inside leading-relaxed text-slate-700">
                        <li>圖像與 <Latex math="x" /> 軸相交於 <span className="font-bold text-slate-800">(1, 0)</span>。</li>
                        <li>圖像與 <Latex math="y" /> 軸不會相交。它位於 <Latex math="y" /> 軸的右方（定義域：<Latex math="x > 0" />）。</li>
                        <li>圖像沒有極大點、極小點或對稱軸。</li>
                      </ol>
                    </td>
                  </tr>

                  {/* 相異之處 */}
                  <tr>
                    <td className="p-3 bg-cyan-50/70 font-bold border-r border-slate-300 text-center align-middle">
                      相異之處
                    </td>
                    <td className="p-4 border-r border-slate-300 bg-white align-top">
                      <ol className="space-y-2 list-decimal list-inside leading-relaxed text-slate-700">
                        <li className="space-y-0.5">
                          <span>符號範圍：</span>
                          <div className="pl-5 space-y-0.5">
                            <div>(a) 對於 <Latex math="0 < x < 1" />，<Latex math="y < 0" /></div>
                            <div>(b) 對於 <Latex math="x > 1" />，<Latex math="y > 0" /></div>
                          </div>
                        </li>
                        <li>當 <Latex math="x" /> 值增加時，<Latex math="y" /> 的值會<span className="font-bold text-emerald-700">相應增加</span>（嚴格遞增函數）。</li>
                        <li>當 <Latex math="x" /> 值增加時，<Latex math="y" /> 值的增加率會<span className="font-bold text-emerald-700">遞減</span>（曲線越來越平緩）。</li>
                      </ol>
                    </td>
                    <td className="p-4 bg-white align-top">
                      <ol className="space-y-2 list-decimal list-inside leading-relaxed text-slate-700">
                        <li className="space-y-0.5">
                          <span>符號範圍：</span>
                          <div className="pl-5 space-y-0.5">
                            <div>(a) 對於 <Latex math="0 < x < 1" />，<Latex math="y > 0" /></div>
                            <div>(b) 對於 <Latex math="x > 1" />，<Latex math="y < 0" /></div>
                          </div>
                        </li>
                        <li>當 <Latex math="x" /> 值增加時，<Latex math="y" /> 的值會<span className="font-bold text-emerald-700">相應減少</span>（嚴格遞減函數）。</li>
                        <li>當 <Latex math="x" /> 值增加時，<Latex math="y" /> 值的減少率會<span className="font-bold text-emerald-700">遞減</span>（下降速度逐漸減緩）。</li>
                      </ol>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* DSE 核心秘技：非線性化為線性（如何建構草圖） */}
          <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-5 border border-teal-200 shadow-sm">
            <h3 className="font-bold text-teal-900 text-lg mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-600"></span>
              DSE 必考核心概念：非線性關係化為「直線」
            </h3>
            <p className="text-slate-700 text-sm leading-relaxed mb-4">
              DSE 卷二 MC 每年必出一條「對數線性圖形題」。題目往往給出一條直線，或者要求你辨認函數關係。解題秘訣在於：<strong>「兩邊取對數，化為直線式 <Latex math="Y = mX + c" />」</strong>。
            </p>

            {/* 模型 1 與 模型 2 對比圖解 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 指數模型 */}
              <div className="bg-white rounded-xl p-4 border border-teal-100 shadow-sm">
                <span className="inline-block bg-teal-100 text-teal-800 text-xs px-2 py-0.5 rounded font-bold mb-2">模型 A：指數型</span>
                <h4 className="font-bold text-slate-800 text-base mb-1"><Latex math="y = k a^x" /></h4>
                <p className="text-xs text-slate-500 mb-2">未知數 <Latex math="x" /> 在次方位置（底數為常數）</p>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs space-y-1 mb-3">
                  <p className="text-slate-600">兩邊取對數：</p>
                  <div className="text-center font-bold text-slate-800">
                    <Latex math="\log y = (\log a) x + \log k" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs bg-teal-50/70 p-2.5 rounded-lg border border-teal-200 text-teal-950 font-medium">
                  <div>y軸 <Latex math="Y = \log y" /></div>
                  <div>x軸 <Latex math="X = x" /></div>
                  <div>斜率 <Latex math="m = \log a" /></div>
                  <div>y截距 <Latex math="c = \log k" /></div>
                </div>
              </div>

              {/* 冪函數模型 */}
              <div className="bg-white rounded-xl p-4 border border-teal-100 shadow-sm">
                <span className="inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-0.5 rounded font-bold mb-2">模型 B：冪函數型</span>
                <h4 className="font-bold text-slate-800 text-base mb-1"><Latex math="y = k x^n" /></h4>
                <p className="text-xs text-slate-500 mb-2">底數為未知數 <Latex math="x" />，次方為常數 <Latex math="n" /></p>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs space-y-1 mb-3">
                  <p className="text-slate-600">兩邊取對數：</p>
                  <div className="text-center font-bold text-slate-800">
                    <Latex math="\log y = n \log x + \log k" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs bg-indigo-50/70 p-2.5 rounded-lg border border-indigo-200 text-indigo-950 font-medium">
                  <div>y軸 <Latex math="Y = \log y" /></div>
                  <div>x軸 <Latex math="X = \log x" /></div>
                  <div>斜率 <Latex math="m = n" /></div>
                  <div>y截距 <Latex math="c = \log k" /></div>
                </div>
              </div>
            </div>

            {/* 教學生如何自建草圖的 4 大步驟 */}
            <div className="mt-5 bg-white rounded-xl p-4 border border-teal-200">
              <h4 className="font-bold text-slate-800 mb-3 text-sm flex items-center gap-2">
                <span className="bg-teal-600 text-white rounded-full w-5 h-5 inline-flex items-center justify-center text-xs font-bold">✍️</span>
                解題第一步：如何自己畫出對數線性草圖？（做卷無圖變有圖秘訣）
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-700">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="font-bold text-teal-700 mb-1">Step 1：確認兩軸名稱</div>
                  <p>先畫十字坐標軸，標明x軸（例如 <Latex math="\log_5 x" />）與y軸（例如 <Latex math="\log_5 y" />），不要寫錯成普通 <Latex math="x, y" />。</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="font-bold text-teal-700 mb-1">Step 2：點出關鍵點或截距</div>
                  <p>x截距代表y坐標為 0（在x軸上）；y截距代表x坐標為 0（在y軸上）。在草圖上點出相應數值刻度。</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="font-bold text-teal-700 mb-1">Step 3：連成直線求斜率</div>
                  <p>連成直線。斜向上代表斜率 <Latex math="m > 0" />，斜向下代表 <Latex math="m < 0" />。用公式 <Latex math="m = \dfrac{Y_2 - Y_1}{X_2 - X_1}" /> 求出斜率。</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="font-bold text-teal-700 mb-1">Step 4：寫斜截式消 log</div>
                  <p>寫出 <Latex math="Y = mX + c" />，代入變數後利用對數加減性質移項合併，最後還原出 <Latex math="x" /> 與 <Latex math="y" /> 的關係。</p>
                </div>
              </div>
            </div>
          </div>

          {/* DSE 經典真題重現與深度拆解 */}
          <div className="bg-white rounded-2xl border-2 border-emerald-300 p-5 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4 flex-wrap gap-2">
              <span className="font-bold text-emerald-800 text-lg flex items-center gap-2">
                <span className="bg-emerald-500 text-white text-xs px-2 py-0.5 rounded font-bold">DSE 必考 MC 真題</span>
                經典實戰：從圖像求變數的關係
              </span>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">DSE 必考題型</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_310px] gap-6 items-start">
              {/* 題目與選項 */}
              <div>
                <p className="text-slate-800 text-base leading-relaxed mb-4 font-medium">
                  圖中的圖像顯示 <Latex math="\log_5 x" /> 與 <Latex math="\log_5 y" /> 之間的線性關係。下列何者必為正確？
                </p>

                {/* 4 個選項 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mb-4">
                  <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-sm flex items-center justify-between">
                    <span>A. <Latex math="x y^2 = 625" /></span>
                  </div>
                  <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-sm flex items-center justify-between">
                    <span>B. <Latex math="x^2 y = 625" /></span>
                  </div>
                  <div className="px-3.5 py-2.5 rounded-lg bg-emerald-50 border-2 border-emerald-400 text-emerald-900 font-bold text-sm flex items-center justify-between shadow-xs">
                    <span>C. <Latex math="\dfrac{y^2}{x} = 625" /></span>
                    <span className="text-emerald-600 font-bold">✓ 正確答案</span>
                  </div>
                  <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-sm flex items-center justify-between">
                    <span>D. <Latex math="\dfrac{y}{x^2} = 625" /></span>
                  </div>
                </div>

                {/* 學生常犯錯誤提示 */}
                <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3 rounded-lg mb-2">
                  <span className="font-bold">⚠️ 考生常見致命陷阱：</span>
                  看見截距是 <Latex math="-4" /> 和 <Latex math="2" />，誤以為是普通 <Latex math="x" /> 和 <Latex math="y" /> 的截距。切記：這是 <strong><Latex math="\log_5 x" /></strong> 和 <strong><Latex math="\log_5 y" /></strong> 的坐標！
                </div>
              </div>

              {/* 依照題目真貌繪製的高清真實 SVG 圖像 */}
              <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200 flex flex-col items-center justify-center">
                <span className="text-xs text-slate-500 font-bold mb-1">題目給出之圖像：</span>
                <svg viewBox="0 0 310 200" className="w-full max-w-[280px] h-auto overflow-visible mx-auto">
                  {/* 水平x軸 log5 x */}
                  <line x1="30" y1="145" x2="275" y2="145" stroke="#1e293b" strokeWidth="1.5" />
                  <polyline points="269,141 275,145 269,149" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="278" y="160" fontSize="13" fontFamily="sans-serif" fill="#1e293b" fontWeight="600">log₅ x</text>

                  {/* 垂直y軸 log5 y (靠右側) */}
                  <line x1="225" y1="175" x2="225" y2="28" stroke="#1e293b" strokeWidth="1.5" />
                  <polyline points="221,34 225,28 229,34" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="225" y="18" fontSize="13" fontFamily="sans-serif" fill="#1e293b" fontWeight="600" textAnchor="middle">log₅ y</text>

                  {/* 原點 O */}
                  <text x="214" y="160" fontSize="13" fontStyle="italic" fontFamily="sans-serif" fill="#1e293b">O</text>

                  {/* x截距 -4 刻度線及標籤 */}
                  <line x1="75" y1="140" x2="75" y2="150" stroke="#1e293b" strokeWidth="1.5" />
                  <text x="75" y="165" fontSize="13" fontFamily="sans-serif" fill="#1e293b" textAnchor="middle" fontWeight="bold">-4</text>

                  {/* y截距 2 刻度線及標籤 */}
                  <line x1="220" y1="65" x2="230" y2="65" stroke="#1e293b" strokeWidth="1.5" />
                  <text x="216" y="62" fontSize="13" fontFamily="sans-serif" fill="#1e293b" textAnchor="end" fontWeight="bold">2</text>

                  {/* 斜直線（通過 (-4, 0) 與 (0, 2)） */}
                  <line x1="45" y1="161" x2="255" y2="49" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />

                  {/* 點高亮標記 */}
                  <circle cx="75" cy="145" r="3.5" fill="#059669" />
                  <circle cx="225" cy="65" r="3.5" fill="#059669" />
                </svg>
              </div>
            </div>

            {/* 逐步拆解教學卡片 */}
            <div className="mt-5 pt-4 border-t border-slate-200">
              <h4 className="font-bold text-slate-800 text-sm mb-3">🛠️ 導師詳細拆解步驟（如何從圖形導出選項 C）：</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {/* 常規代數法 */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
                  <div>
                    <span className="font-bold text-teal-800 text-xs px-2 py-0.5 rounded bg-teal-100 mb-2 inline-block">解法一：直線方程法（必學正統）</span>
                    <ol className="space-y-2 text-slate-700 mt-1">
                      <li>
                        <strong>1. 讀出直線上的兩點坐標：</strong>
                        <div className="pl-3 text-xs text-slate-600 mt-0.5">
                          x截距為 <Latex math="-4 \Rightarrow (-4, 0)" />；y截距為 <Latex math="2 \Rightarrow (0, 2)" />
                        </div>
                      </li>
                      <li>
                        <strong>2. 求直線斜率 <Latex math="m" />：</strong>
                        <div className="text-center my-1 bg-white p-1.5 rounded border border-slate-200">
                          <Latex math="m = \dfrac{2 - 0}{0 - (-4)} = \dfrac{2}{4} = \dfrac{1}{2}" />
                        </div>
                      </li>
                      <li>
                        <strong>3. 寫出直線方程：</strong>
                        <div className="text-center my-1 bg-white p-1.5 rounded border border-slate-200">
                          <Latex math="\log_5 y = \dfrac{1}{2} \log_5 x + 2" />
                        </div>
                      </li>
                      <li>
                        <strong>4. 移項並運用對數法則化簡：</strong>
                        <div className="bg-white p-2.5 rounded border border-slate-200 text-xs space-y-1">
                          <p>兩邊同乘 2：<Latex math="2\log_5 y = \log_5 x + 4" /></p>
                          <p>移項同底相減：<Latex math="\log_5 (y^2) - \log_5 x = 4" /></p>
                          <p>對數相減變真數相除：<Latex math="\log_5 \left(\dfrac{y^2}{x}\right) = 4" /></p>
                          <p className="font-bold text-emerald-700">化為指數形式：<Latex math="\dfrac{y^2}{x} = 5^4 = 625" /></p>
                        </div>
                      </li>
                    </ol>
                  </div>
                  <div className="mt-2 text-center text-xs font-bold text-emerald-800 bg-emerald-100/70 py-1 rounded">
                    ∴ 答案為 C
                  </div>
                </div>

                {/* 考場秒殺代點法 */}
                <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200 flex flex-col justify-between">
                  <div>
                    <span className="font-bold text-amber-900 text-xs px-2 py-0.5 rounded bg-amber-200/80 mb-2 inline-block">解法二：考場 10 秒代點秒殺法（MC 絕技）</span>
                    <p className="text-xs text-slate-700 leading-relaxed mb-3">
                      如果考試時間不夠或對 log 移項不熟練，直接從圖形中找一個最簡單的整數點代入選項驗算：
                    </p>
                    
                    <div className="bg-white p-3 rounded-lg border border-amber-200 text-xs space-y-2 mb-3">
                      <p className="font-bold text-slate-800">選取x截距點 <Latex math="(-4, 0)" />：</p>
                      <ul className="list-disc list-inside space-y-1 text-slate-700">
                        <li>x軸坐標為 <Latex math="-4 \implies \log_5 x = -4 \implies x = 5^{-4} = \dfrac{1}{625}" /></li>
                        <li>y軸坐標為 <Latex math="0 \implies \log_5 y = 0 \implies y = 5^0 = 1" /></li>
                      </ul>
                      <div className="pt-2 border-t border-slate-100">
                        <p className="text-slate-800 font-bold mb-1">將 <Latex math="x = \dfrac{1}{625}, y = 1" /> 代入選項驗證：</p>
                        <div className="space-y-0.5 text-slate-600">
                          <div>A. <Latex math="xy^2 = \dfrac{1}{625} \times 1^2 \neq 625" /> ❌</div>
                          <div>B. <Latex math="x^2 y = \left(\dfrac{1}{625}\right)^2 \times 1 \neq 625" /> ❌</div>
                          <div className="text-emerald-700 font-bold">C. <Latex math="\dfrac{y^2}{x} = \dfrac{1^2}{\dfrac{1}{625}} = 625" /> ✅ 成立！</div>
                          <div>D. <Latex math="\dfrac{y}{x^2} = \dfrac{1}{\left(\dfrac{1}{625}\right)^2} \neq 625" /> ❌</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center text-xs font-bold text-amber-900 bg-amber-200/70 py-1 rounded">
                    ⚡ 毋須複雜移項，代點 10 秒即出答案！
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 變形題型：底數不同型 */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              進階題型：兩軸對數底數不同（換底公式型）
            </h3>
            <p className="text-sm text-slate-600 mb-3">
              若題目兩軸底數不同（如x軸為 <Latex math="\log_{25} x" />，y軸為 <Latex math="\log_5 y" />），必須先用換底公式統一底數：
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4 items-center">
              <div className="space-y-2 text-sm text-slate-700">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <span className="font-bold text-blue-700">題目例題：</span>
                  已知直線的x截距為 <Latex math="2" />，y截距為 <Latex math="12" />。若關係式為 <Latex math="y = m x^n" />，求 <Latex math="n" /> 的值。
                </div>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1.5 text-xs">
                  <p><strong>① 統一x軸與y軸底數：</strong></p>
                  <p className="text-center font-bold">
                    <Latex math="\log_{25} x = \dfrac{\log_5 x}{\log_5 25} = \dfrac{\log_5 x}{2} = \dfrac{1}{2} \log_5 x" />
                  </p>
                  <p><strong>② 求圖中直線的斜率與方程：</strong></p>
                  <p>斜率 <Latex math="M = \dfrac{0 - 12}{2 - 0} = -6" />，y截距 <Latex math="C = 12" /></p>
                  <p>因此直線為：<Latex math="\log_5 y = -6(\log_{25} x) + 12" /></p>
                  <p><strong>③ 代入換底結果：</strong></p>
                  <p><Latex math="\log_5 y = -6 \left( \dfrac{1}{2} \log_5 x \right) + 12 = -3 \log_5 x + 12" /></p>
                  <p>消除對數：<Latex math="y = 5^{12} \cdot x^{-3}" /></p>
                  <p className="font-bold text-blue-700">對比 <Latex math="y = m x^n \implies n = -3" /></p>
                </div>
              </div>

              {/* 換底示意草圖 */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col items-center">
                <span className="text-xs text-slate-500 font-bold mb-1">對應草圖：</span>
                <svg viewBox="0 0 240 160" className="w-full max-w-[240px] h-auto overflow-visible mx-auto">
                  {/* 坐標軸 */}
                  <line x1="25" y1="130" x2="220" y2="130" stroke="#1e293b" strokeWidth="1.5" />
                  <polyline points="214,126 220,130 214,134" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="220" y="145" fontSize="11" fontFamily="sans-serif" fill="#1e293b">log₂₅ x</text>

                  <line x1="50" y1="150" x2="50" y2="20" stroke="#1e293b" strokeWidth="1.5" />
                  <polyline points="46,26 50,20 54,26" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="50" y="12" fontSize="11" fontFamily="sans-serif" fill="#1e293b" textAnchor="middle">log₅ y</text>

                  <text x="40" y="142" fontSize="11" fontStyle="italic" fontFamily="sans-serif" fill="#1e293b">O</text>

                  {/* y截距 12 */}
                  <line x1="46" y1="40" x2="54" y2="40" stroke="#1e293b" strokeWidth="1.5" />
                  <text x="42" y="44" fontSize="11" fontFamily="sans-serif" fill="#1e293b" textAnchor="end" fontWeight="bold">12</text>

                  {/* x截距 2 */}
                  <line x1="160" y1="126" x2="160" y2="134" stroke="#1e293b" strokeWidth="1.5" />
                  <text x="160" y="146" fontSize="11" fontFamily="sans-serif" fill="#1e293b" textAnchor="middle" fontWeight="bold">2</text>

                  {/* 直線（斜向下） */}
                  <line x1="30" y1="25" x2="185" y2="149" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="50" cy="40" r="3" fill="#2563eb" />
                  <circle cx="160" cy="130" r="3" fill="#2563eb" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="log-equations" title="指數方程與對數方程" num={4} color="purple" activeSub={activeSub} sectionRef={s4}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-50 rounded-lg p-4 border border-red-200">
              <h3 className="font-bold text-red-800 mb-2">🎈 指數相等</h3>
              <p className="text-slate-700 mb-2"><Latex math="\textcolor{red}{a}^{\textcolor{blue}{x}} = 3^{\textcolor{blue}{x}} \rightarrow \textcolor{red}{a} = 3" /></p>
              <p className="text-sm text-slate-500">e.g. <Latex math="2^5 = a^5 \rightarrow 2 = a" /></p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <h3 className="font-bold text-orange-800 mb-2">🎈 底數字相等</h3>
              <p className="text-slate-700 mb-2"><Latex math="\textcolor{purple}{2}^{\textcolor{red}{5}} = \textcolor{purple}{2}^{\textcolor{red}{y}} \rightarrow 5 = \textcolor{red}{y}" /></p>
              <p className="text-sm text-slate-500">e.g. <Latex math="2^x = 64 \rightarrow 2^x = 2^6 \rightarrow x = 6" /></p>
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <h3 className="font-bold text-purple-800 mb-3">💡 如看見方程的未知數 (x) 在指數部份，需兩邊加 log！</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-3 rounded-lg">
                <MathDisplay latex={String.raw`
\begin{aligned}
2^x &= 30 \\
\log(2^x) &= \log 30 \quad \leftarrow \text{要加括號} \\
x \log 2 &= \log 30 \\
x &= \frac{\log 30}{\log 2} \\
x &= 4.91 \quad \leftarrow \text{(準確至 3 位有效數字)}
\end{aligned}
                `} className="text-[10px] md:text-base" />
              </div>
              <div className="bg-white p-3 rounded-lg">
                <MathDisplay latex={String.raw`
\begin{aligned}
8^x &= 50 \quad \leftarrow \log(8^x) = \log 50 \\
x \log 8 &= \log 50 \\
x &= \frac{\log 50}{\log 8} \quad \leftarrow \text{計算機出 ANS} \\
x &= 1.88
\end{aligned}
                `} />
              </div>
            </div>
            <div className="bg-slate-100 p-3 mt-3 rounded-lg">
              <p className="text-sm text-slate-600 mb-1">例：(右邊為多項式也一樣)</p>
              <Latex math="2^x = 30 + y" /> <br />
              <Latex math="\log (2^x) = \log(30 + y)" /> <span className="text-red-600 text-sm font-bold">← 要加括號</span>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-bold text-blue-800 mb-3">💡 如原本有 log，需想辦法刪除 log 部份</h3>
            <div className="bg-white p-4 rounded-lg mb-3">
              <p className="text-sm text-slate-600 mb-2">e.g. 13.</p>
              <MathDisplay latex={String.raw`
\begin{aligned}
\log (x − 1) &= −1 \quad \leftarrow \text{1, 2, 3 可轉化成為 } \log (\text{對數}) \\
\log (x − 1) &= −\log 10 \quad ( \text{或 } \log \frac{1}{10} ) \\
\log (x − 1) &= \log 10^{−1} \\
x − 1 &= 10^{−1} \\
x − 1 &= \frac{1}{10} \\
x &= \frac{11}{10}
\end{aligned}
              `} />
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="text-sm text-slate-600 mb-2">e.g. 25.</p>
              <MathDisplay latex={String.raw`
\begin{aligned}
\log (4x − 1) &= \log 5(2x + 1) − 1 \\
\log (4x − 1) &= \log 5(2x + 1) − \log 10 \\
\log (4x − 1) &= \log \left[ \frac{5(2x + 1)}{10} \right] \\
\log (4x − 1) &= \log \left( \frac{2x + 1}{2} \right) \\
4x − 1 &= \frac{2x + 1}{2} \\
8x − 2 &= 2x + 1 \\
6x &= 3 \\
x &= 0.5
\end{aligned}
              `} />
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="log-applications" title="應用題" num={5} color="amber" activeSub={activeSub} sectionRef={s5}>
        <div className="space-y-4">
          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <h3 className="font-bold text-amber-800 mb-2">常見應用題型</h3>
            <div className="flex items-center gap-3">
              <ul className="text-slate-700 list-none space-y-1 font-bold">
                <li>- 黎克特制地震</li>
                <li>- 聲音的強度</li>
              </ul>
              <span className="inline-block text-red-600 font-bold text-5xl leading-none scale-y-125">{"}"}</span>
              <span className="text-red-600 font-bold text-xl">不用記公式，題目會提供</span>
            </div>
            <div className="text-slate-700 font-bold mt-1">- 其他</div>
          </div>
        </div>
      </CollapsibleSection>
    </>
  );
};
