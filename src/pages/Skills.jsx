import React from 'react';
import {
  SiReact, SiJavascript, SiPython, SiNodedotjs, SiMongodb, SiMysql,
  SiHtml5, SiCss3, SiTailwindcss, SiBootstrap, SiGit, SiGithub,
  SiFirebase, SiFigma, SiExpress, SiFlutter, SiDart, SiKotlin,
  SiSwift, SiAndroid, SiApple, SiHostinger, SiGooglecloud, SiClaude,
  SiOpenai, SiVercel
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { FiArrowRight, FiCloud } from 'react-icons/fi';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Mobile Development',
      skills: [
        { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
        { name: 'React Native', icon: SiReact, color: '#61dafb' },
        { name: 'Dart', icon: SiDart, color: '#0175C2' },
        { name: 'Kotlin', icon: SiKotlin, color: '#7F52FF' },
        { name: 'Android', icon: SiAndroid, color: '#3DDC84' },
        { name: 'iOS', icon: SiApple, color: '#000000' },
      ]
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React', icon: SiReact, color: '#61dafb' },
        { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
        { name: 'HTML', icon: SiHtml5, color: '#e34f26' },
        { name: 'CSS', icon: SiCss3, color: '#1572b6' },
        { name: 'Tailwind', icon: SiTailwindcss, color: '#06b6d4' },
        { name: 'Bootstrap', icon: SiBootstrap, color: '#7952b3' },
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
        { name: 'Express', icon: SiExpress, color: '#000000' },
        { name: 'Python', icon: SiPython, color: '#3776ab' },
        { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
        { name: 'MySQL', icon: SiMysql, color: '#4479a1' },
        { name: 'Firebase', icon: SiFirebase, color: '#ffca28' },
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git', icon: SiGit, color: '#f05032' },
        { name: 'GitHub', icon: SiGithub, color: '#181717' },
        { name: 'Figma', icon: SiFigma, color: '#f24e1e' },
        { name: 'Flutter Flow', icon: SiFlutter, color: '#02569B' },
      ]
    },
    {
      title: 'Cloud & Hosting',
      skills: [
        { name: 'Hostinger', icon: SiHostinger, color: '#673de6' },
        { name: 'AWS', icon: FaAws, color: '#ff9900' },
        { name: 'Microsoft Azure', icon: FiCloud, color: '#0078d4' },
        { name: 'Google Cloud', icon: SiGooglecloud, color: '#4285f4' },
        { name: 'Vercel', icon: SiVercel, color: '#000000' },
      ]
    },
    {
      title: 'AI & Developer Tools',
      skills: [
        { name: 'Claude Code', icon: SiClaude, color: '#d97757' },
        { name: 'OpenAI Codex', icon: SiOpenai, color: '#412991' },
      ]
    },
  ];

  return (
    <div className="section" style={{ paddingTop: 'calc(var(--nav-height) + 48px)' }}>
      {/* Section Header */}
      <div className="section-header fade-in">
        <h1 className="section-title">Skills & Technologies</h1>
        <p className="section-subtitle">
          A full-stack toolkit for building mobile apps, web products, and cloud-ready experiences with AI-assisted development.
        </p>
      </div>

      {/* Skills Categories */}
      <div className="skills-categories fade-in fade-in-delay-1">
        {skillCategories.map((category, categoryIndex) => (
          <div key={category.title}>
            <h3 className="skill-category-title">{category.title}</h3>
            <div className="skills-grid">
              {category.skills.map((skill) => {
                const IconComponent = skill.icon;
                return (
                  <div key={skill.name} className="skill-card">
                    <IconComponent
                      className="skill-icon"
                    />
                    <span className="skill-name">{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
