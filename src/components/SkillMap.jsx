import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const SkillMap = () => {
  const [activeNode, setActiveNode] = useState(null);

  // 10 Verified Skills positioned around the central SATHWIK node
  const nodes = [
    { id: 'python', name: 'Python', category: 'PROGRAMMING', angle: 0, distance: 160 },
    { id: 'java', name: 'Java', category: 'PROGRAMMING', angle: 36, distance: 160 },
    { id: 'ml', name: 'Machine Learning', category: 'DATA SCIENCE', angle: 72, distance: 175 },
    { id: 'pandas', name: 'Pandas', category: 'DATA SCIENCE', angle: 108, distance: 155 },
    { id: 'numpy', name: 'NumPy', category: 'DATA SCIENCE', angle: 144, distance: 155 },
    { id: 'sklearn', name: 'Scikit-learn', category: 'DATA SCIENCE', angle: 180, distance: 175 },
    { id: 'powerbi', name: 'Power BI', category: 'ANALYTICS', angle: 216, distance: 160 },
    { id: 'mysql', name: 'MySQL', category: 'ANALYTICS', angle: 252, distance: 160 },
    { id: 'git', name: 'Git', category: 'TOOLS', angle: 288, distance: 150 },
    { id: 'github', name: 'GitHub', category: 'TOOLS', angle: 324, distance: 150 },
  ];

  return (
    <div className="relative w-full h-[480px] sm:h-[540px] bg-[#10251D] rounded-sm border border-[#D9C7A5]/30 p-6 flex flex-col justify-between overflow-hidden shadow-xl select-none">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-50 pointer-events-none" />

      {/* Top Header Information */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#D9C7A5]/20 pb-3 text-[11px] font-mono-code text-[#D9C7A5]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C46A3A]" />
          <span className="font-semibold tracking-[0.2em] uppercase text-[#F4F1EA]">
            SYSTEM TOPOLOGY MAP
          </span>
        </div>
        <span className="text-xs text-[#D9C7A5]/60 font-mono-code">
          10 VERIFIED NODES
        </span>
      </div>

      {/* Center Interactive SVG / Visual Map */}
      <div className="relative flex-1 flex items-center justify-center">
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full max-w-[440px] max-h-[440px] overflow-visible"
        >
          {/* Concentric Orbit Circles */}
          <circle
            cx="250"
            cy="250"
            r="160"
            fill="none"
            stroke="#D9C7A5"
            strokeOpacity="0.15"
            strokeDasharray="4 4"
          />
          <circle
            cx="250"
            cy="250"
            r="110"
            fill="none"
            stroke="#D9C7A5"
            strokeOpacity="0.1"
          />

          {/* Connection Lines from Center SATHWIK to Each Node */}
          {nodes.map((node) => {
            const rad = (node.angle * Math.PI) / 180;
            const x = 250 + node.distance * Math.cos(rad);
            const y = 250 + node.distance * Math.sin(rad);
            const isHovered = activeNode === node.id;

            return (
              <g key={`line-${node.id}`}>
                <line
                  x1="250"
                  y1="250"
                  x2={x}
                  y2={y}
                  stroke={isHovered ? '#C46A3A' : '#D9C7A5'}
                  strokeOpacity={isHovered ? 0.9 : 0.25}
                  strokeWidth={isHovered ? 2 : 1}
                  strokeDasharray={isHovered ? 'none' : '2 2'}
                  className="transition-all duration-300"
                />
                {isHovered && (
                  <circle
                    cx={(250 + x) / 2}
                    cy={(250 + y) / 2}
                    r="3"
                    fill="#C46A3A"
                    className="animate-ping"
                  />
                )}
              </g>
            );
          })}

          {/* Center Hub: SATHWIK */}
          <g>
            <circle
              cx="250"
              cy="250"
              r="46"
              fill="#18201C"
              stroke="#D9C7A5"
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
            <circle
              cx="250"
              cy="250"
              r="40"
              fill="#10251D"
              stroke="#C46A3A"
              strokeWidth="1"
            />
            <text
              x="250"
              y="246"
              textAnchor="middle"
              fill="#F4F1EA"
              fontSize="12"
              fontFamily="'Playfair Display', serif"
              fontWeight="bold"
              letterSpacing="1"
            >
              SATHWIK
            </text>
            <text
              x="250"
              y="262"
              textAnchor="middle"
              fill="#D9C7A5"
              fontSize="8"
              fontFamily="'JetBrains Mono', monospace"
              letterSpacing="2"
              opacity="0.8"
            >
              CORE NODE
            </text>
          </g>

          {/* Peripheral Skill Nodes */}
          {nodes.map((node) => {
            const rad = (node.angle * Math.PI) / 180;
            const x = 250 + node.distance * Math.cos(rad);
            const y = 250 + node.distance * Math.sin(rad);
            const isHovered = activeNode === node.id;

            return (
              <g
                key={`node-${node.id}`}
                className="cursor-pointer transition-transform duration-200"
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
              >
                {/* Outer halo */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 20 : 14}
                  fill="#10251D"
                  stroke={isHovered ? '#C46A3A' : '#D9C7A5'}
                  strokeWidth={isHovered ? 2 : 1}
                  strokeOpacity={isHovered ? 1 : 0.4}
                  className="transition-all duration-200"
                />

                {/* Inner point */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 5 : 3.5}
                  fill={isHovered ? '#C46A3A' : '#D9C7A5'}
                  className="transition-all duration-200"
                />

                {/* Skill Label Text */}
                <text
                  x={x}
                  y={y > 250 ? y + 26 : y - 18}
                  textAnchor="middle"
                  fill={isHovered ? '#F4F1EA' : '#D9C7A5'}
                  fontSize={isHovered ? '11' : '10'}
                  fontWeight={isHovered ? '600' : '400'}
                  fontFamily="'JetBrains Mono', monospace"
                  className="transition-all duration-200 pointer-events-none drop-shadow"
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Info Bar / Active Selection */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#D9C7A5]/20 pt-3 text-[11px] font-mono-code text-[#D9C7A5]/70">
        <div>
          {activeNode ? (
            <span className="text-[#F4F1EA]">
              NODE: <span className="text-[#C46A3A] font-semibold">{nodes.find((n) => n.id === activeNode)?.name}</span>{' '}
              ({nodes.find((n) => n.id === activeNode)?.category})
            </span>
          ) : (
            <span>HOVER / TOUCH ANY NODE TO INSPECT LINK</span>
          )}
        </div>
        <div className="text-[10px] text-[#D9C7A5]/50">
          ARCHITECTURE // STACK
        </div>
      </div>
    </div>
  );
};

export default SkillMap;
