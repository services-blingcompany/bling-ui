// react-src/index.jsx
import { useEffect as useEffect4, useId as useId3, useRef as useRef4, useState as useState3 } from "react";

// react-src/logoTrazos.js
var VIEWBOX = "0 0 108.42 43.42";
var LOGO_SVG = '<g id="c" data-name="a"><path fill="currentColor" d="M.02,32.33V0H12.51c3.01,0,5.28,.75,6.79,2.25,1.53,1.5,2.29,3.56,2.29,6.18,0,1.63-.28,2.96-.83,4-.55,1.04-1.46,1.93-2.72,2.65,2.08,.41,3.58,1.08,4.49,2.01,1.39,1.42,2.08,3.44,2.08,6.06s-.87,4.73-2.63,6.37c-1.97,1.86-4.81,2.79-8.52,2.79H0l.02,.02ZM8.42,12.72h1.54c1.28,0,2.26-.27,2.93-.81,.68-.54,1.02-1.32,1.02-2.35s-.33-1.81-1.01-2.35c-.67-.54-1.65-.81-2.95-.81h-1.54v6.32Zm0,13.08h1.87c1.86,0,3.24-.2,4.14-.59,.52-.24,.94-.61,1.24-1.13,.31-.51,.46-1.09,.46-1.72,0-1.31-.54-2.24-1.61-2.79-.47-.25-.98-.41-1.53-.49-.55-.07-1.5-.11-2.85-.11h-1.73v6.82h0Z"/><path fill="currentColor" d="M37.01,0V32.33h-7.76V0h7.76Z"/><path fill="currentColor" d="M50.04,12.72v19.61h-7.76V12.72h7.76Z"/><path fill="currentColor" d="M108.42,10.35V30.82c0,3-.37,5.2-1.11,6.59-1.17,2.21-2.92,3.82-5.25,4.83-1.8,.79-3.94,1.18-6.41,1.18-4.29,0-7.64-1.28-10.06-3.84-1.29-1.37-2.08-2.9-2.37-4.57h8.73c.52,1.47,1.75,2.2,3.69,2.2,1.56,0,2.79-.47,3.68-1.4s1.34-2.21,1.34-3.84v-2.08c-1.17,1.07-2.26,1.82-3.28,2.25s-2.23,.64-3.63,.64c-3.6,0-6.43-1.31-8.5-3.93-1.53-1.94-2.3-4.33-2.3-7.18,0-3.6,1.14-6.53,3.43-8.79,2.13-2.1,4.71-3.15,7.74-3.15,1.4,0,2.61,.23,3.63,.67,1.02,.45,1.98,1.2,2.9,2.24v-2.3h7.77Zm-12.4,5.93c-1.39,0-2.56,.49-3.53,1.47-.98,.98-1.47,2.14-1.47,3.48,0,1.42,.49,2.62,1.47,3.6,.96,.98,2.14,1.47,3.55,1.47s2.55-.49,3.53-1.47,1.47-2.16,1.47-3.55-.48-2.57-1.44-3.53-2.15-1.45-3.57-1.47h0Z"/><path fill="currentColor" d="M46.16,0c1.21,0,2.25,.43,3.1,1.28,.85,.85,1.28,1.88,1.28,3.08s-.43,2.25-1.28,3.1-1.88,1.28-3.08,1.28-2.26-.43-3.1-1.28c-.85-.87-1.28-1.92-1.28-3.15s.43-2.18,1.28-3.02,1.88-1.28,3.08-1.29Z"/><g transform="translate(41.209239 -5.170848) scale(0.078747)" style="fill:var(--nc-brand,#fc0)"><path d="M372.13,493.17c0,12.6-5.11,24.01-13.36,32.25-8.25,8.25-19.65,13.36-32.25,13.36s-24.01-5.11-32.25-13.36c-8.25-8.25-13.36-19.65-13.36-32.25,0-1.83,.1-3.62,.32-5.39,14.53,3.5,29.71,5.34,45.31,5.34s30.77-1.84,45.31-5.34c.22,1.77,.32,3.57,.32,5.39h-.04Z"/><path d="M277.86,149.16c-15.89,5.13-30.69,12.69-43.94,22.27-3.95,2.84-7.76,5.87-11.42,9.07-5.48,4.77-10.63,9.92-15.41,15.41-2.87,3.3-5.62,6.71-8.21,10.25-7.86,10.68-14.41,22.39-19.42,34.88-1.19,2.95-2.28,5.95-3.29,9l-33.17-10.8c.19-.58,.37-1.15,.57-1.72,5.96-17.49,14.37-33.86,24.81-48.69l2.28-3.18c11.94-16.27,26.37-30.6,42.74-42.42l4.8-3.37c13.15-8.92,27.46-16.26,42.64-21.74l6.22-2.12,10.77,33.17h.03Z"/><path d="M510,239.24l-33.17,10.78c-1-3.05-2.1-6.05-3.29-9-5.01-12.49-11.56-24.2-19.41-34.88-2.59-3.53-5.33-6.94-8.21-10.24-4.77-5.48-9.93-10.64-15.41-15.41-3.67-3.2-7.47-6.22-11.42-9.07-13.25-9.58-28.05-17.15-43.94-22.27l10.78-33.15,6.22,2.12c15.19,5.48,29.49,12.82,42.64,21.74l4.8,3.37c8.38,6.06,16.25,12.76,23.54,20.05,6.95,6.95,13.37,14.43,19.2,22.38,.78,1.06,1.54,2.12,2.3,3.21,10.43,14.82,18.82,31.18,24.78,48.66,.2,.57,.38,1.14,.57,1.72h.02Z"/><path d="M473.55,405.7v70.04H179.45v-70.04l18.44-13.38,9.2-6.68v-86.76c.1-12.85,2.25-25.22,6.11-36.81,.25-.75,.51-1.49,.77-2.23s.53-1.48,.81-2.21c.5-1.3,1.01-2.6,1.55-3.89,.16-.39,.33-.79,.51-1.18,.18-.44,.37-.88,.57-1.31,.24-.53,.49-1.08,.73-1.61,.31-.65,.62-1.3,.94-1.95,.32-.66,.65-1.31,.98-1.97h0c.37-.74,.75-1.46,1.14-2.18,.37-.7,.76-1.4,1.15-2.1l.06-.11c.37-.64,.73-1.27,1.1-1.91,.05-.07,.08-.15,.13-.22,.26-.44,.53-.89,.8-1.33,1.83-3.03,3.82-5.96,5.91-8.8,7.38-10.01,16.3-18.82,26.4-26.09,9.99-7.19,21.13-12.88,33.1-16.72,11.54-3.72,23.84-5.72,36.6-5.72s25.06,2,36.6,5.72c11.96,3.85,23.11,9.54,33.09,16.72,5.25,3.78,10.18,7.96,14.74,12.53,4.22,4.22,8.12,8.75,11.67,13.56,7.35,9.94,13.19,21.07,17.18,33.03,3.87,11.59,6.01,23.96,6.11,36.81v86.76l9.2,6.67,18.43,13.39,.02-.04h.06Z"/></g></g>';

// react-src/iconosApps.js
var ID_ICONO = "%ID%";
var APPS_CON_ICONO = ["chat", "cloud", "jobs", "contable", "alias", "suite", "social", "pay", "shop"];
var ICONOS_APPS = {
  "chat": {
    "nombre": "Bling Chat",
    "viewBox": "0 0 24 24",
    "cuerpo": '<path d="M 8.061 13.061 C 8.936 12.186 10.064 12.186 10.939 13.061 L 10.939 10.939 C 10.064 11.814 8.936 11.814 8.061 10.939 Z" fill="currentColor" stroke="none" /><path d="M 13.061 13.061 C 13.936 12.186 15.064 12.186 15.939 13.061 L 15.939 10.939 C 15.064 11.814 13.936 11.814 13.061 10.939 Z" fill="currentColor" stroke="none" /><circle cx="7" cy="12" r="1.5" stroke="none" fill="currentColor" /><circle cx="12" cy="12" r="1.5" stroke="none" fill="currentColor" /><circle cx="17" cy="12" r="1.5" stroke="none" fill="currentColor" /><path d="M 3 9 C 3 6.66 3.66 6 6 6 L 18 6 C 20.34 6 21 6.66 21 9 L 21 14.64 C 21 17.261 20.261 18 17.64 18 L 14 18 L 12 21 L 10 18 L 6 18 C 3.66 18 3 17.34 3 15 L 3 9 Z" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" />'
  },
  "cloud": {
    "nombre": "Bling Cloud",
    "viewBox": "0 0 24 24",
    "cuerpo": '<defs><mask id="%ID%-0" maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72"><rect x="-24" y="-24" width="72" height="72" fill="black" /><circle cx="6" cy="14" r="3" stroke="white" stroke-width="3" fill="white" /><circle cx="19" cy="14" r="3" stroke="white" stroke-width="3" fill="white" /><circle cx="10" cy="10" r="2" stroke="white" stroke-width="3" fill="white" /><circle cx="12" cy="14" r="4.243" stroke="white" stroke-width="3" fill="white" /><circle cx="14" cy="10" r="2.828" stroke="white" stroke-width="3" fill="white" /><circle cx="6" cy="14" r="3" stroke="none" fill="black" /><circle cx="19" cy="14" r="3" stroke="none" fill="black" /><circle cx="10" cy="10" r="2" stroke="none" fill="black" /><circle cx="12" cy="14" r="4.243" stroke="none" fill="black" /><circle cx="14" cy="10" r="2.828" stroke="none" fill="black" /></mask></defs><g mask="url(#%ID%-0)"><circle cx="6" cy="14" r="3" stroke="currentColor" stroke-width="3" fill="currentColor" /><circle cx="19" cy="14" r="3" stroke="currentColor" stroke-width="3" fill="currentColor" /><circle cx="10" cy="10" r="2" stroke="currentColor" stroke-width="3" fill="currentColor" /><circle cx="12" cy="14" r="4.243" stroke="currentColor" stroke-width="3" fill="currentColor" /><circle cx="14" cy="10" r="2.828" stroke="currentColor" stroke-width="3" fill="currentColor" /></g>'
  },
  "jobs": {
    "nombre": "Bling Jobs",
    "viewBox": "0 0 24 24",
    "cuerpo": '<defs><mask id="%ID%-0" maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72"><rect x="-24" y="-24" width="72" height="72" fill="black" /><rect x="11" y="11" width="2" height="3" stroke="white" stroke-width="3" fill="white" stroke-linecap="round" stroke-linejoin="round" /><rect x="11" y="11" width="2" height="3" stroke="none" fill="black" /></mask></defs><g mask="url(#%ID%-0)"><rect x="11" y="11" width="2" height="3" stroke="currentColor" stroke-width="3" fill="currentColor" stroke-linecap="round" stroke-linejoin="round" /></g><path d="M 8 8 L 8 6.4 C 8 4.528 8.528 4 10.4 4 L 13.6 4 C 15.472 4 16 4.528 16 6.4 L 16 8" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 10 12 L 4 10 L 4 9.4 C 4 7.528 4.528 7 6.4 7 L 17.6 7 C 19.472 7 20 7.528 20 9.4 L 20 10 L 14 12" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 10 12 L 4 10 L 4 15.12 C 4 17.366 4.634 18 6.88 18 L 17.12 18 C 19.366 18 20 17.366 20 15.12 L 20 10 L 14 12" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" />'
  },
  "contable": {
    "nombre": "Bling Contable",
    "viewBox": "0 0 24 24",
    "cuerpo": '<path d="M 9.381 14.619 C 9.951 15.188 9.951 15.812 9.381 16.381 L 10.619 16.381 C 10.049 15.812 10.049 15.188 10.619 14.619 Z" fill="currentColor" stroke="none" /><path d="M 13.381 12.619 C 13.651 12.888 13.651 13.112 13.381 13.381 L 14.619 13.381 C 14.349 13.112 14.349 12.888 14.619 12.619 Z" fill="currentColor" stroke="none" /><path d="M 13.381 15.619 C 13.651 15.888 13.651 16.112 13.381 16.381 L 14.619 16.381 C 14.349 16.112 14.349 15.888 14.619 15.619 Z" fill="currentColor" stroke="none" /><path d="M 17.381 10.619 C 17.942 11.18 17.942 11.82 17.381 12.381 L 18.619 12.381 C 18.058 11.82 18.058 11.18 18.619 10.619 Z" fill="currentColor" stroke="none" /><path d="M 17.381 14.619 C 17.942 15.18 17.942 15.82 17.381 16.381 L 18.619 16.381 C 18.058 15.82 18.058 15.18 18.619 14.619 Z" fill="currentColor" stroke="none" /><path d="M 6.949 12.316 C 7.232 11.465 8.833 10.665 9.684 10.949 L 9.051 9.684 C 8.768 10.535 7.167 11.335 6.316 11.051 Z" fill="currentColor" stroke="none" /><path d="M 10.99 10.141 C 11.119 9.237 12.954 7.861 13.859 7.99 L 13.01 6.859 C 12.881 7.763 11.046 9.139 10.141 9.01 Z" fill="currentColor" stroke="none" /><path d="M 14.857 7.514 C 15.326 6.733 16.704 6.389 17.486 6.857 L 17.143 5.486 C 16.674 6.267 15.296 6.611 14.514 6.143 Z" fill="currentColor" stroke="none" /><path d="M 10 14 L 10 14" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><line x1="10" y1="17" x2="10" y2="18" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 6 16 L 6 18" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><line x1="14" y1="12" x2="14" y2="12" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><line x1="14" y1="14" x2="14" y2="15" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><line x1="14" y1="17" x2="14" y2="18" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 18 10 L 18 10 L 18 10" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><line x1="18" y1="13" x2="18" y2="14" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 18 17 L 18 18" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><circle cx="6" cy="12" r="1" stroke="none" fill="currentColor" /><circle cx="10" cy="10" r="1" stroke="none" fill="currentColor" /><circle cx="14" cy="7" r="1" stroke="none" fill="currentColor" /><circle cx="18" cy="6" r="1" stroke="none" fill="currentColor" />'
  },
  "alias": {
    "nombre": "Bling Alias",
    "viewBox": "0 0 24 24",
    "cuerpo": '<path d="M 15.778 12.495 C 15.826 12.484 15.934 12.473 15.983 12.474 L 15.81 10.745 C 15.762 10.756 15.654 10.767 15.605 10.766 Z" fill="currentColor" stroke="none" /><path d="M 15.809 11.097 C 15.958 10.971 15.984 10.958 16.175 10.919 L 15.435 9.394 C 15.287 9.519 15.261 9.532 15.07 9.571 Z" fill="currentColor" stroke="none" /><path d="M 15.153 14.281 C 15.306 14.31 15.362 14.334 15.488 14.425 L 16.161 12.855 C 16.008 12.827 15.952 12.803 15.826 12.712 Z" fill="currentColor" stroke="none" /><path d="M 15.981 15.875 C 16.681 15.89 17.018 16.177 17 16.978 L 17.978 16 C 17.177 16.018 16.89 15.681 16.875 14.981 Z" fill="currentColor" stroke="none" /><path d="M 16.875 19.019 C 16.89 18.319 17.177 17.982 17.978 18 L 17 17.022 C 17.018 17.823 16.681 18.11 15.981 18.125 Z" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="3.606" stroke="currentColor" stroke-width="1.75" fill="none" /><path d="M 12 20 C 7.612 19.927 4.073 16.388 4 12 C 4.073 7.612 7.612 4.073 12 4 C 16.388 4.073 19.927 7.612 20 12" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 16 8 L 16 15" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 12 20 C 13.395 19.995 14.767 19.652 16 19" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><circle cx="18" cy="17" r="1" stroke="none" fill="currentColor" />'
  },
  "suite": {
    "nombre": "Bling Suite",
    "viewBox": "0 0 24 24",
    "cuerpo": '<path d="M 17.939 6.061 C 18.913 7.034 18.913 9.966 17.939 10.939 L 20.061 10.939 C 19.087 9.966 19.087 7.034 20.061 6.061 Z" fill="currentColor" stroke="none" /><path d="M 17.939 3.939 C 16.963 4.915 14.037 4.915 13.061 3.939 L 13.061 6.061 C 14.037 5.085 16.963 5.085 17.939 6.061 Z" fill="currentColor" stroke="none" /><path d="M 15 8.018 C 15.016 8.89 14.377 9.529 13.565 9.544 L 14.456 10.435 C 14.471 9.623 15.11 8.984 15.982 9 Z" fill="currentColor" stroke="none" /><path d="M 8.018 9 C 8.878 8.984 9.529 9.636 9.544 10.435 L 10.435 9.544 C 9.636 9.529 8.984 8.878 9 8.018 Z" fill="currentColor" stroke="none" /><path d="M 9.187 11.342 C 8.546 11.904 6.911 11.904 6.128 11.011 L 6.128 12.989 C 6.911 12.096 8.546 12.096 9.187 12.658 Z" fill="currentColor" stroke="none" /><path d="M 11.312 14.777 C 11.821 15.425 11.89 16.543 10.764 17.428 L 13.236 17.428 C 12.11 16.543 12.179 15.425 12.688 14.777 Z" fill="currentColor" stroke="none" /><path d="M 14.813 12.658 C 15.454 12.096 17.089 12.096 17.872 12.989 L 17.872 11.011 C 17.089 11.904 15.454 11.904 14.813 11.342 Z" fill="currentColor" stroke="none" /><path d="M 12.658 9.187 C 12.095 8.545 12.095 6.911 12.989 6.128 L 11.011 6.128 C 11.905 6.911 11.905 8.545 11.342 9.187 Z" fill="currentColor" stroke="none" /><path d="M 13.565 14.456 C 14.349 14.47 15.016 15.137 15 15.982 L 15.982 15 C 15.137 15.016 14.47 14.349 14.456 13.565 Z" fill="currentColor" stroke="none" /><path d="M 9.544 13.565 C 9.53 14.349 8.863 15.016 8.018 15 L 9 15.982 C 8.984 15.137 9.651 14.47 10.435 14.456 Z" fill="currentColor" stroke="none" /><path d="M 18.763 17.014 C 17.372 17.18 17.076 16.577 16.993 15.881 L 15.881 16.993 C 16.577 17.076 17.18 17.372 17.014 18.763 Z" fill="currentColor" stroke="none" /><path d="M 6.061 17.939 C 5.087 16.966 5.087 14.034 6.061 13.061 L 3.939 13.061 C 4.913 14.034 4.913 16.966 3.939 17.939 Z" fill="currentColor" stroke="none" /><path d="M 6.022 20.098 C 7.106 19.089 9.35 19.089 10.536 20.363 L 10.536 17.637 C 9.35 18.911 7.106 18.911 6.022 17.902 Z" fill="currentColor" stroke="none" /><path d="M 6.497 18.911 C 6.425 17.696 7.073 17.057 8.059 16.998 L 7.002 15.941 C 6.943 16.927 6.304 17.575 5.089 17.503 Z" fill="currentColor" stroke="none" /><path d="M 4.862 13.494 C 6.115 13.609 7.096 14.916 7.004 15.908 L 8.191 15.018 C 7.213 14.828 6.232 13.521 6.472 12.286 Z" fill="currentColor" stroke="none" /><path d="M 13.998 19.082 C 14.061 17.553 15.006 16.96 15.959 16.999 L 15.029 15.76 C 14.8 16.685 13.966 17.426 12.48 17.059 Z" fill="currentColor" stroke="none" /><path d="M 11.52 17.059 C 10.034 17.426 9.2 16.685 8.971 15.76 L 8.041 16.999 C 8.994 16.96 9.939 17.553 10.002 19.082 Z" fill="currentColor" stroke="none" /><path d="M 17.528 12.286 C 17.768 13.521 16.787 14.828 15.809 15.018 L 16.996 15.908 C 16.904 14.916 17.885 13.609 19.138 13.494 Z" fill="currentColor" stroke="none" /><circle cx="5" cy="5" r="2" stroke="none" fill="currentColor" /><circle cx="19" cy="5" r="1.5" stroke="none" fill="currentColor" /><circle cx="16" cy="8" r="1" stroke="none" fill="currentColor" /><circle cx="8" cy="8" r="1" stroke="none" fill="currentColor" /><circle cx="12" cy="12" r="2.236" stroke="currentColor" stroke-width="1.75" fill="none" /><circle cx="19" cy="19" r="2" stroke="none" fill="currentColor" /><circle cx="5" cy="19" r="1.5" stroke="none" fill="currentColor" /><circle cx="5" cy="12" r="1.5" stroke="none" fill="currentColor" /><circle cx="12" cy="19" r="2" stroke="none" fill="currentColor" /><circle cx="19" cy="12" r="1.5" stroke="none" fill="currentColor" /><circle cx="12" cy="5" r="1.5" stroke="none" fill="currentColor" /><circle cx="16" cy="16" r="1" stroke="none" fill="currentColor" /><circle cx="8" cy="16" r="1" stroke="none" fill="currentColor" />'
  },
  "social": {
    "nombre": "Bling Social",
    "viewBox": "0 0 24 24",
    "cuerpo": '<circle cx="9" cy="8" r="3.5" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 3 19 C 3 15.7 5.7 13.75 9 13.75 C 12.3 13.75 15 15.7 15 19" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 15.5 4.75 C 17.2 5.1 18.5 6.4 18.5 8.1 C 18.5 9.8 17.2 11.1 15.5 11.45" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 17.5 14.2 C 19.6 14.9 21 16.6 21 19" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" />'
  },
  "pay": {
    "nombre": "Bling Pay",
    "viewBox": "0 0 24 24",
    "cuerpo": '<path d="M 3 8.4 C 3 6.528 3.528 6 5.4 6 L 18.6 6 C 20.472 6 21 6.528 21 8.4 L 21 15.6 C 21 17.472 20.472 18 18.6 18 L 5.4 18 C 3.528 18 3 17.472 3 15.6 Z" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 3 10.25 L 21 10.25" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 6.75 14.25 L 10 14.25" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><circle cx="17" cy="14.25" r="1.25" stroke="none" fill="currentColor" />'
  },
  "shop": {
    "nombre": "Bling Shop",
    "viewBox": "0 0 24 24",
    "cuerpo": '<path d="M 5.6 8 L 18.4 8 L 19.5 18.2 C 19.68 19.9 18.9 20.75 17.2 20.75 L 6.8 20.75 C 5.1 20.75 4.32 19.9 4.5 18.2 Z" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M 8.5 11.25 L 8.5 7 C 8.5 4.9 10 3.25 12 3.25 C 14 3.25 15.5 4.9 15.5 7 L 15.5 11.25" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" />'
  }
};

// marca/marca.json
var marca_default = {
  $comentario: "Fuente \xFAnica de la marca. Para un rebrand: cambi\xE1 estos valores y/o marca/campana.png, corr\xE9 `npm run marca` y public\xE1 un tag nuevo de bling-ui.",
  nombre: "Bling",
  nombreCorto: "Bling",
  colorMarca: "#ffcc00",
  fondoIcono: "#09090b",
  colorTema: "#000000",
  campana: "campana.png",
  logo: "logo.svg"
};

// react-src/controles.jsx
import { Fragment, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Fragment as Fragment2, jsx, jsxs } from "react/jsx-runtime";
var normalizar = (t) => String(t ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function Icono({ trazos, className }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      className,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: trazos.map((d) => /* @__PURE__ */ jsx("path", { d }, d))
    }
  );
}
var FLECHA = ["m6 9 6 6 6-6"];
var TILDE = ["M20 6 9 17l-5-5"];
var LUPA = ["m21 21-4.3-4.3", "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"];
var esMac = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");
function usarAtajo(tecla, accion, { conModificador = true } = {}) {
  const ultima = useRef(accion);
  useEffect(() => {
    ultima.current = accion;
  });
  useEffect(() => {
    const alApretar = (e) => {
      if (String(e.key).toLowerCase() !== tecla.toLowerCase()) return;
      if (conModificador && !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      ultima.current(e);
    };
    window.addEventListener("keydown", alApretar);
    return () => window.removeEventListener("keydown", alApretar);
  }, [tecla, conModificador]);
}
function Select({
  opciones = [],
  valor,
  onCambio,
  multiple = false,
  buscable = false,
  placeholder = "Eleg\xED una opci\xF3n",
  sinResultados = "Sin resultados",
  deshabilitado = false,
  invalido = false,
  id,
  className = "",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby
}) {
  const [abierto, setAbierto] = useState(false);
  const [filtro, setFiltro] = useState("");
  const [activa, setActiva] = useState(-1);
  const [arriba, setArriba] = useState(false);
  const raiz = useRef(null);
  const disparador = useRef(null);
  const buscador = useRef(null);
  const idBase = useId();
  const idLista = `${idBase}-lista`;
  const idOpcion = (i) => `${idBase}-op-${i}`;
  const elegidos = useMemo(
    () => new Set(multiple ? valor ?? [] : valor == null ? [] : [valor]),
    [multiple, valor]
  );
  const visibles = useMemo(() => {
    const f = normalizar(filtro.trim());
    if (!f) return opciones;
    return opciones.filter((o) => normalizar(o.etiqueta).includes(f) || normalizar(o.detalle).includes(f));
  }, [opciones, filtro]);
  const primeraHabilitada = (lista) => lista.findIndex((o) => !o.deshabilitada);
  const cerrar = useCallback((devolverFoco = true) => {
    setAbierto(false);
    setFiltro("");
    if (devolverFoco) disparador.current?.focus();
  }, []);
  const abrir = () => {
    if (deshabilitado) return;
    const caja = raiz.current?.getBoundingClientRect();
    const abajo = caja ? window.innerHeight - caja.bottom : 999;
    setArriba(Boolean(caja) && abajo < 300 && caja.top > abajo);
    const i = opciones.findIndex((o) => elegidos.has(o.valor));
    setActiva(i >= 0 ? i : primeraHabilitada(opciones));
    setAbierto(true);
  };
  useEffect(() => {
    if (!abierto) return void 0;
    if (buscable) buscador.current?.focus();
    const fuera = (e) => {
      if (!raiz.current?.contains(e.target)) cerrar(false);
    };
    document.addEventListener("mousedown", fuera);
    return () => document.removeEventListener("mousedown", fuera);
  }, [abierto, buscable, cerrar]);
  useEffect(() => {
    if (abierto) setActiva(primeraHabilitada(visibles));
  }, [filtro]);
  useEffect(() => {
    if (!abierto || activa < 0) return;
    document.getElementById(idOpcion(activa))?.scrollIntoView({ block: "nearest" });
  }, [activa, abierto]);
  const elegir = (o) => {
    if (!o || o.deshabilitada) return;
    if (!multiple) {
      onCambio?.(o.valor);
      cerrar();
      return;
    }
    const nuevos = new Set(elegidos);
    if (nuevos.has(o.valor)) nuevos.delete(o.valor);
    else nuevos.add(o.valor);
    onCambio?.(opciones.filter((x) => nuevos.has(x.valor)).map((x) => x.valor));
  };
  const mover = (paso) => {
    if (!visibles.length) return;
    let i = activa;
    for (let n = 0; n < visibles.length; n += 1) {
      i = (i + paso + visibles.length) % visibles.length;
      if (!visibles[i].deshabilitada) break;
    }
    setActiva(i);
  };
  const alApretar = (e) => {
    if (!abierto) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        abrir();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      mover(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      mover(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiva(primeraHabilitada(visibles));
    } else if (e.key === "End") {
      e.preventDefault();
      const desdeAtras = [...visibles].reverse().findIndex((o) => !o.deshabilitada);
      setActiva(desdeAtras < 0 ? -1 : visibles.length - 1 - desdeAtras);
    } else if (e.key === "Enter" || e.key === " " && !buscable) {
      e.preventDefault();
      elegir(visibles[activa]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      cerrar();
    } else if (e.key === "Tab") {
      cerrar(false);
    } else if (!buscable && e.key.length === 1) {
      const letra = normalizar(e.key);
      const desde = activa + 1;
      const orden = [...visibles.slice(desde), ...visibles.slice(0, desde)];
      const hallada = orden.find((o) => !o.deshabilitada && normalizar(o.etiqueta).startsWith(letra));
      if (hallada) setActiva(visibles.indexOf(hallada));
    }
  };
  const seleccion = opciones.filter((o) => elegidos.has(o.valor));
  let contenido = placeholder;
  if (seleccion.length && !multiple) contenido = seleccion[0].etiqueta;
  if (seleccion.length && multiple) {
    contenido = /* @__PURE__ */ jsxs(Fragment2, { children: [
      seleccion.slice(0, 2).map((o) => /* @__PURE__ */ jsx("span", { className: "select-etiqueta", children: o.etiqueta }, String(o.valor))),
      seleccion.length > 2 && /* @__PURE__ */ jsxs("span", { className: "select-etiqueta", children: [
        "+",
        seleccion.length - 2
      ] })
    ] });
  }
  const activaId = abierto && activa >= 0 && visibles[activa] ? idOpcion(activa) : void 0;
  return /* @__PURE__ */ jsxs("div", { className: `select ${className}`.trim(), ref: raiz, children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        ref: disparador,
        type: "button",
        id,
        className: "select-disparador",
        "aria-haspopup": "listbox",
        "aria-expanded": abierto,
        "aria-controls": abierto ? idLista : void 0,
        "aria-activedescendant": buscable ? void 0 : activaId,
        "aria-invalid": invalido || void 0,
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledby,
        disabled: deshabilitado,
        onClick: () => abierto ? cerrar() : abrir(),
        onKeyDown: alApretar,
        children: [
          /* @__PURE__ */ jsx("span", { className: "select-valor", "data-vacio": seleccion.length ? void 0 : "", children: contenido }),
          /* @__PURE__ */ jsx(Icono, { className: "select-flecha", trazos: FLECHA })
        ]
      }
    ),
    abierto && /* @__PURE__ */ jsxs("div", { className: "select-lista", "data-arriba": arriba ? "" : void 0, children: [
      buscable && /* @__PURE__ */ jsxs("div", { className: "select-buscar", children: [
        /* @__PURE__ */ jsx(Icono, { trazos: LUPA }),
        /* @__PURE__ */ jsx(
          "input",
          {
            ref: buscador,
            value: filtro,
            onChange: (e) => setFiltro(e.target.value),
            onKeyDown: alApretar,
            placeholder: "Buscar",
            "aria-label": "Buscar",
            role: "combobox",
            "aria-expanded": "true",
            "aria-autocomplete": "list",
            "aria-controls": idLista,
            "aria-activedescendant": activaId
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "select-opciones", role: "listbox", id: idLista, "aria-multiselectable": multiple || void 0, children: visibles.length === 0 ? /* @__PURE__ */ jsx("p", { className: "select-vacio", children: sinResultados }) : visibles.map((o, i) => /* @__PURE__ */ jsxs(Fragment, { children: [
        o.grupo && o.grupo !== visibles[i - 1]?.grupo && /* @__PURE__ */ jsx("p", { className: "select-grupo", role: "presentation", children: o.grupo }),
        /* @__PURE__ */ jsxs(
          "div",
          {
            id: idOpcion(i),
            role: "option",
            className: "select-opcion",
            "aria-selected": elegidos.has(o.valor),
            "aria-disabled": o.deshabilitada || void 0,
            "data-activa": i === activa ? "true" : void 0,
            onMouseEnter: () => {
              if (!o.deshabilitada) setActiva(i);
            },
            onMouseDown: (e) => e.preventDefault(),
            onClick: () => elegir(o),
            children: [
              /* @__PURE__ */ jsx(Icono, { className: "select-check", trazos: TILDE }),
              /* @__PURE__ */ jsx("span", { children: o.etiqueta }),
              o.detalle && /* @__PURE__ */ jsx("span", { className: "select-detalle", children: o.detalle })
            ]
          }
        )
      ] }, String(o.valor))) })
    ] })
  ] });
}
function Buscador({ onAbrir, texto = "Buscar", atajo, className = "" }) {
  const [mac, setMac] = useState(false);
  useEffect(() => {
    setMac(esMac());
  }, []);
  const tecla = atajo === void 0 ? mac ? "\u2318 K" : "Ctrl K" : atajo;
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type: "button",
      className: `buscador ${className}`.trim(),
      onClick: onAbrir,
      "aria-keyshortcuts": mac ? "Meta+K" : "Control+K",
      children: [
        /* @__PURE__ */ jsx(Icono, { trazos: LUPA }),
        /* @__PURE__ */ jsx("span", { className: "buscador-texto", children: texto }),
        tecla && /* @__PURE__ */ jsx("kbd", { className: "atajo", children: tecla })
      ]
    }
  );
}
function PaletaComandos({
  abierta,
  onCerrar,
  grupos = [],
  placeholder = "Busc\xE1 una secci\xF3n o una acci\xF3n",
  sinResultados = "No encontramos nada con eso"
}) {
  const [filtro, setFiltro] = useState("");
  const [activa, setActiva] = useState(0);
  const entrada = useRef(null);
  const anterior = useRef(null);
  const idBase = useId();
  const idItem = (i) => `${idBase}-it-${i}`;
  const lista = useMemo(() => {
    const f = normalizar(filtro.trim());
    const salida = [];
    for (const g of grupos) {
      const items = (g.items ?? []).filter(
        (it) => !f || normalizar(it.etiqueta).includes(f) || normalizar(it.detalle).includes(f) || (it.palabras ?? []).some((p) => normalizar(p).includes(f))
      );
      if (items.length) salida.push({ titulo: g.titulo, items });
    }
    return salida;
  }, [grupos, filtro]);
  const planos = useMemo(() => lista.flatMap((g) => g.items), [lista]);
  useEffect(() => {
    if (!abierta) return void 0;
    anterior.current = document.activeElement;
    setFiltro("");
    setActiva(0);
    const t = setTimeout(() => entrada.current?.focus(), 0);
    return () => {
      clearTimeout(t);
      anterior.current?.focus?.();
    };
  }, [abierta]);
  useEffect(() => {
    setActiva(0);
  }, [filtro]);
  useEffect(() => {
    if (!abierta) return;
    document.getElementById(idItem(activa))?.scrollIntoView({ block: "nearest" });
  }, [activa, abierta]);
  if (!abierta) return null;
  const ejecutar = (it) => {
    if (!it) return;
    onCerrar?.();
    it.onElegir?.();
  };
  const alApretar = (e) => {
    const total = planos.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiva((i) => total ? (i + 1) % total : 0);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiva((i) => total ? (i - 1 + total) % total : 0);
    } else if (e.key === "Enter") {
      e.preventDefault();
      ejecutar(planos[activa]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onCerrar?.();
    }
  };
  let n = -1;
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: "velo paleta-velo",
      onMouseDown: (e) => {
        if (e.target === e.currentTarget) onCerrar?.();
      },
      children: /* @__PURE__ */ jsxs("div", { className: "paleta", role: "dialog", "aria-modal": "true", "aria-label": "Buscar", children: [
        /* @__PURE__ */ jsxs("div", { className: "paleta-buscar", children: [
          /* @__PURE__ */ jsx(Icono, { trazos: LUPA }),
          /* @__PURE__ */ jsx(
            "input",
            {
              ref: entrada,
              value: filtro,
              onChange: (e) => setFiltro(e.target.value),
              onKeyDown: alApretar,
              placeholder,
              role: "combobox",
              "aria-expanded": "true",
              "aria-autocomplete": "list",
              "aria-controls": `${idBase}-lista`,
              "aria-activedescendant": planos.length ? idItem(activa) : void 0
            }
          ),
          /* @__PURE__ */ jsx("kbd", { className: "atajo", children: "Esc" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "paleta-resultados", role: "listbox", id: `${idBase}-lista`, children: planos.length === 0 ? /* @__PURE__ */ jsx("p", { className: "paleta-vacio", children: sinResultados }) : lista.map((g) => /* @__PURE__ */ jsxs("div", { role: "group", "aria-label": g.titulo, children: [
          /* @__PURE__ */ jsx("p", { className: "paleta-grupo", children: g.titulo }),
          g.items.map((it) => {
            n += 1;
            const i = n;
            return /* @__PURE__ */ jsxs(
              "div",
              {
                id: idItem(i),
                role: "option",
                "aria-selected": i === activa,
                className: "paleta-item",
                "data-activa": i === activa ? "true" : void 0,
                onMouseMove: () => setActiva(i),
                onMouseDown: (e) => e.preventDefault(),
                onClick: () => ejecutar(it),
                children: [
                  it.icono,
                  /* @__PURE__ */ jsx("span", { children: it.etiqueta }),
                  it.detalle && /* @__PURE__ */ jsx("span", { className: "paleta-item-detalle", children: it.detalle }),
                  it.atajo && /* @__PURE__ */ jsx("kbd", { className: "atajo", children: it.atajo })
                ]
              },
              it.id ?? it.etiqueta
            );
          })
        ] }, g.titulo)) }),
        /* @__PURE__ */ jsxs("div", { className: "paleta-pie", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("kbd", { className: "atajo", children: "\u2191" }),
            /* @__PURE__ */ jsx("kbd", { className: "atajo", children: "\u2193" }),
            " para moverte"
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("kbd", { className: "atajo", children: "Enter" }),
            " para abrir"
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("kbd", { className: "atajo", children: "Esc" }),
            " para cerrar"
          ] })
        ] })
      ] })
    }
  );
}

// react-src/datos.jsx
import { useEffect as useEffect2, useMemo as useMemo2, useRef as useRef2, useState as useState2 } from "react";
import { Fragment as Fragment3, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var MAX_SERIES = 8;
var colorSerie = (i) => i < MAX_SERIES ? `var(--grafica-${i + 1})` : "var(--grafica-apagada)";
var fmt = new Intl.NumberFormat("es-UY", { maximumFractionDigits: 2 });
var fmtCompacto = new Intl.NumberFormat("es-UY", { notation: "compact", maximumFractionDigits: 1 });
var formatoNumero = (n) => Number.isFinite(n) ? fmt.format(n) : "\u2014";
var formatoEje = (n, tope) => Math.abs(tope) >= 1e4 ? fmtCompacto.format(n) : fmt.format(n);
var conSigno = (n) => `${n > 0 ? "+" : n < 0 ? "\u2212" : ""}${fmt.format(Math.abs(n))}`;
function pasoLindo(rango, marcas = 4) {
  const bruto = rango / marcas || 1;
  const magnitud = 10 ** Math.floor(Math.log10(bruto));
  const r = bruto / magnitud;
  const paso = r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10;
  return paso * magnitud;
}
function escala(maximo, minimo = 0) {
  const piso0 = Math.min(0, minimo);
  const techo0 = maximo > piso0 ? maximo : piso0 + 1;
  const paso = pasoLindo(techo0 - piso0);
  const piso = Math.floor(piso0 / paso) * paso;
  const tope = Math.ceil(techo0 / paso) * paso;
  const marcas = [];
  for (let v = piso; v <= tope + paso / 2; v += paso) marcas.push(Number(v.toFixed(10)));
  return { piso, tope, marcas };
}
function usarAncho() {
  const ref = useRef2(null);
  const [ancho, setAncho] = useState2(0);
  useEffect2(() => {
    const el = ref.current;
    if (!el) return void 0;
    setAncho(el.clientWidth);
    const obs = new ResizeObserver(([e]) => setAncho(Math.round(e.contentRect.width)));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, ancho];
}
function indicesVisibles(categorias, espacio) {
  const n = categorias.length;
  if (!n) return [];
  const largo = Math.max(...categorias.map((c) => String(c).length)) * 6.5 + 12;
  const cada = Math.max(1, Math.ceil(largo / Math.max(espacio, 1)));
  const idx = [];
  for (let i = 0; i < n; i += cada) idx.push(i);
  if (idx[idx.length - 1] !== n - 1) {
    if (n - 1 - idx[idx.length - 1] < cada * 0.7) idx.pop();
    idx.push(n - 1);
  }
  return idx;
}
function Flecha({ abajo = false }) {
  return /* @__PURE__ */ jsx2("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx2("path", { d: abajo ? "M12 5v14M19 12l-7 7-7-7" : "M12 19V5M5 12l7-7 7 7" }) });
}
function Leyenda({ series, linea = false }) {
  if (series.length < 2) return null;
  return /* @__PURE__ */ jsx2("ul", { className: "grafica-leyenda", children: series.map((s, i) => /* @__PURE__ */ jsxs2("li", { children: [
    /* @__PURE__ */ jsx2("span", { className: `grafica-muestra${linea ? " grafica-muestra-linea" : ""}`, style: { background: colorSerie(i) } }),
    s.nombre
  ] }, s.nombre)) });
}
function VerDatos({ categorias, series, formato, tituloCategoria }) {
  return /* @__PURE__ */ jsxs2("details", { className: "grafica-datos", children: [
    /* @__PURE__ */ jsx2("summary", { children: "Ver los datos" }),
    /* @__PURE__ */ jsx2("div", { className: "tabla-contenedor", children: /* @__PURE__ */ jsxs2("table", { className: "tabla-datos", children: [
      /* @__PURE__ */ jsx2("thead", { children: /* @__PURE__ */ jsxs2("tr", { children: [
        /* @__PURE__ */ jsx2("th", { children: tituloCategoria }),
        series.map((s) => /* @__PURE__ */ jsx2("th", { className: "num", children: s.nombre }, s.nombre))
      ] }) }),
      /* @__PURE__ */ jsx2("tbody", { children: categorias.map((c, i) => /* @__PURE__ */ jsxs2("tr", { children: [
        /* @__PURE__ */ jsx2("td", { children: c }),
        series.map((s) => /* @__PURE__ */ jsx2("td", { className: "num cifra", children: formato(s.valores[i]) }, s.nombre))
      ] }, String(c))) })
    ] }) })
  ] });
}
function Pista({ x, y, ancho, titulo, filas, formato, linea }) {
  const aLaDerecha = x < ancho * 0.62;
  const estilo = { top: Math.max(0, y), left: aLaDerecha ? x + 14 : void 0, right: aLaDerecha ? void 0 : ancho - x + 14 };
  return /* @__PURE__ */ jsxs2("div", { className: "grafica-pista", style: estilo, role: "status", children: [
    /* @__PURE__ */ jsx2("div", { className: "grafica-pista-titulo", children: titulo }),
    filas.map((f) => /* @__PURE__ */ jsxs2("div", { className: "grafica-pista-fila", children: [
      /* @__PURE__ */ jsx2("span", { className: `grafica-muestra${linea ? " grafica-muestra-linea" : ""}`, style: { background: f.color } }),
      /* @__PURE__ */ jsx2("span", { children: f.nombre }),
      /* @__PURE__ */ jsx2("span", { className: "grafica-pista-valor", children: formato(f.valor) })
    ] }, f.nombre))
  ] });
}
function teclasActivo(e, activo, setActivo, n) {
  const mapa = { ArrowRight: 1, ArrowLeft: -1 };
  if (e.key in mapa) {
    e.preventDefault();
    setActivo(Math.min(n - 1, Math.max(0, (activo ?? (mapa[e.key] > 0 ? -1 : n)) + mapa[e.key])));
  } else if (e.key === "Home") {
    e.preventDefault();
    setActivo(0);
  } else if (e.key === "End") {
    e.preventDefault();
    setActivo(n - 1);
  } else if (e.key === "Escape") {
    setActivo(null);
  }
}
function resumen(series, categorias, formato) {
  if (!categorias.length) return "Sin datos";
  return series.map((s) => `${s.nombre}: de ${formato(s.valores[0])} en ${categorias[0]} a ${formato(s.valores[s.valores.length - 1])} en ${categorias[categorias.length - 1]}`).join(". ");
}
function GraficoLineas({
  categorias = [],
  series = [],
  alto = 220,
  area = false,
  desdeCero = true,
  formato = formatoNumero,
  titulo = "Gr\xE1fico de l\xEDneas",
  tituloCategoria = "Per\xEDodo",
  className = ""
}) {
  const [lienzo, ancho] = usarAncho();
  const [activo, setActivo] = useState2(null);
  const svg = useRef2(null);
  const n = categorias.length;
  const valores = series.flatMap((s) => s.valores).filter(Number.isFinite);
  const { piso, tope, marcas } = escala(valores.length ? Math.max(...valores) : 1, desdeCero || !valores.length ? 0 : Math.min(...valores));
  const izquierda = Math.max(...marcas.map((m2) => formatoEje(m2, tope).length)) * 6.2 + 12;
  const m = { arriba: 8, derecha: 12, abajo: 26, izquierda };
  const w = Math.max(1, ancho - m.izquierda - m.derecha);
  const h = alto - m.arriba - m.abajo;
  const x = (i) => m.izquierda + (n <= 1 ? w / 2 : i * w / (n - 1));
  const y = (v) => m.arriba + h - (v - piso) / (tope - piso || 1) * h;
  const camino = (vals) => vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const visibles = indicesVisibles(categorias, n > 1 ? w / (n - 1) : w);
  const alMover = (e) => {
    if (n < 1) return;
    const caja = svg.current.getBoundingClientRect();
    const i = Math.round((e.clientX - caja.left - m.izquierda) / w * (n - 1));
    setActivo(Math.min(n - 1, Math.max(0, i)));
  };
  return /* @__PURE__ */ jsxs2("div", { className: `grafica ${className}`.trim(), children: [
    /* @__PURE__ */ jsxs2("div", { className: "grafica-lienzo", ref: lienzo, style: { height: alto }, children: [
      ancho > 0 && /* @__PURE__ */ jsxs2(
        "svg",
        {
          ref: svg,
          width: ancho,
          height: alto,
          role: "img",
          tabIndex: 0,
          "aria-label": `${titulo}. ${resumen(series, categorias, formato)}. Us\xE1 las flechas para recorrer los valores.`,
          onPointerMove: alMover,
          onPointerLeave: () => setActivo(null),
          onBlur: () => setActivo(null),
          onKeyDown: (e) => teclasActivo(e, activo, setActivo, n),
          children: [
            marcas.map((t) => /* @__PURE__ */ jsxs2("g", { children: [
              /* @__PURE__ */ jsx2("line", { className: t === 0 ? "grafica-base" : "grafica-cuadricula", x1: m.izquierda, x2: ancho - m.derecha, y1: Math.round(y(t)) + 0.5, y2: Math.round(y(t)) + 0.5 }),
              /* @__PURE__ */ jsx2("text", { className: "grafica-texto-eje", x: m.izquierda - 8, y: y(t), dy: "0.32em", textAnchor: "end", children: formatoEje(t, tope) })
            ] }, t)),
            visibles.map((i) => /* @__PURE__ */ jsx2("text", { className: "grafica-texto-categoria", x: x(i), y: alto - 6, textAnchor: n > 1 && i === 0 ? "start" : n > 1 && i === n - 1 ? "end" : "middle", children: categorias[i] }, i)),
            area && series.map((s, k) => /* @__PURE__ */ jsx2("path", { d: `${camino(s.valores)}L${x(n - 1)},${y(Math.max(piso, 0))}L${x(0)},${y(Math.max(piso, 0))}Z`, fill: colorSerie(k), opacity: 0.1 }, `a-${s.nombre}`)),
            series.map((s, k) => /* @__PURE__ */ jsx2("path", { d: camino(s.valores), fill: "none", stroke: colorSerie(k), strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }, s.nombre)),
            activo != null && /* @__PURE__ */ jsxs2(Fragment3, { children: [
              /* @__PURE__ */ jsx2("line", { className: "grafica-cursor", x1: Math.round(x(activo)) + 0.5, x2: Math.round(x(activo)) + 0.5, y1: m.arriba, y2: m.arriba + h }),
              series.map(
                (s, k) => Number.isFinite(s.valores[activo]) ? /* @__PURE__ */ jsx2("circle", { cx: x(activo), cy: y(s.valores[activo]), r: 4, fill: colorSerie(k), stroke: "var(--nc-surface)", strokeWidth: 2 }, s.nombre) : null
              )
            ] })
          ]
        }
      ),
      activo != null && ancho > 0 && /* @__PURE__ */ jsx2(
        Pista,
        {
          x: x(activo),
          y: Math.min(...series.map((s) => y(s.valores[activo] ?? piso))) - 8,
          ancho,
          titulo: categorias[activo],
          filas: series.map((s, k) => ({ nombre: s.nombre, color: colorSerie(k), valor: s.valores[activo] })),
          formato,
          linea: true
        }
      )
    ] }),
    /* @__PURE__ */ jsx2(Leyenda, { series, linea: true }),
    /* @__PURE__ */ jsx2(VerDatos, { categorias, series, formato, tituloCategoria })
  ] });
}
function GraficoBarras({
  categorias = [],
  series = [],
  alto = 220,
  etiquetas = false,
  formato = formatoNumero,
  titulo = "Gr\xE1fico de barras",
  tituloCategoria = "Categor\xEDa",
  className = ""
}) {
  const [lienzo, ancho] = usarAncho();
  const [activo, setActivo] = useState2(null);
  const n = categorias.length;
  const k = Math.max(1, series.length);
  const valores = series.flatMap((s) => s.valores).filter(Number.isFinite);
  const { piso, tope, marcas } = escala(valores.length ? Math.max(...valores) : 1, 0);
  const izquierda = Math.max(...marcas.map((t) => formatoEje(t, tope).length)) * 6.2 + 12;
  const m = { arriba: etiquetas ? 18 : 8, derecha: 4, abajo: 26, izquierda };
  const w = Math.max(1, ancho - m.izquierda - m.derecha);
  const h = alto - m.arriba - m.abajo;
  const banda = w / Math.max(1, n);
  const anchoBarra = Math.min(24, Math.max(3, (banda * 0.72 - (k - 1) * 2) / k));
  const anchoGrupo = k * anchoBarra + (k - 1) * 2;
  const y = (v) => m.arriba + h - (v - piso) / (tope - piso || 1) * h;
  const base = y(0);
  const xBarra = (i, j) => m.izquierda + i * banda + (banda - anchoGrupo) / 2 + j * (anchoBarra + 2);
  const barra = (x0, t, ancho0) => {
    const alto0 = Math.max(0, base - t);
    const r = Math.min(4, ancho0 / 2, alto0);
    return `M${x0},${base}V${t + r}A${r},${r} 0 0 1 ${x0 + r},${t}H${x0 + ancho0 - r}A${r},${r} 0 0 1 ${x0 + ancho0},${t + r}V${base}Z`;
  };
  const visibles = indicesVisibles(categorias, banda);
  return /* @__PURE__ */ jsxs2("div", { className: `grafica ${className}`.trim(), children: [
    /* @__PURE__ */ jsxs2("div", { className: "grafica-lienzo", ref: lienzo, style: { height: alto }, children: [
      ancho > 0 && /* @__PURE__ */ jsxs2(
        "svg",
        {
          width: ancho,
          height: alto,
          role: "img",
          tabIndex: 0,
          "aria-label": `${titulo}. ${resumen(series, categorias, formato)}. Us\xE1 las flechas para recorrer las categor\xEDas.`,
          onPointerLeave: () => setActivo(null),
          onBlur: () => setActivo(null),
          onKeyDown: (e) => teclasActivo(e, activo, setActivo, n),
          children: [
            marcas.map((t) => /* @__PURE__ */ jsxs2("g", { children: [
              /* @__PURE__ */ jsx2("line", { className: t === 0 ? "grafica-base" : "grafica-cuadricula", x1: m.izquierda, x2: ancho - m.derecha, y1: Math.round(y(t)) + 0.5, y2: Math.round(y(t)) + 0.5 }),
              /* @__PURE__ */ jsx2("text", { className: "grafica-texto-eje", x: m.izquierda - 8, y: y(t), dy: "0.32em", textAnchor: "end", children: formatoEje(t, tope) })
            ] }, t)),
            activo != null && /* @__PURE__ */ jsx2("rect", { x: m.izquierda + activo * banda, y: m.arriba, width: banda, height: h, fill: "var(--color-surface-2)", opacity: 0.7 }),
            categorias.map(
              (c, i) => series.map(
                (s, j) => Number.isFinite(s.valores[i]) ? /* @__PURE__ */ jsx2("path", { d: barra(xBarra(i, j), y(s.valores[i]), anchoBarra), fill: colorSerie(j) }, `${c}-${s.nombre}`) : null
              )
            ),
            etiquetas && series.length === 1 && categorias.map(
              (c, i) => Number.isFinite(series[0].valores[i]) ? /* @__PURE__ */ jsx2("text", { className: "grafica-texto-eje", x: xBarra(i, 0) + anchoBarra / 2, y: y(series[0].valores[i]) - 5, textAnchor: "middle", children: formatoEje(series[0].valores[i], tope) }, `e-${c}`) : null
            ),
            visibles.map((i) => /* @__PURE__ */ jsx2("text", { className: "grafica-texto-categoria", x: m.izquierda + i * banda + banda / 2, y: alto - 6, textAnchor: "middle", children: categorias[i] }, `c-${i}`)),
            categorias.map((c, i) => /* @__PURE__ */ jsx2("rect", { x: m.izquierda + i * banda, y: m.arriba, width: banda, height: h, fill: "transparent", onPointerEnter: () => setActivo(i) }, `z-${c}`))
          ]
        }
      ),
      activo != null && ancho > 0 && /* @__PURE__ */ jsx2(
        Pista,
        {
          x: m.izquierda + activo * banda + banda / 2,
          y: Math.min(...series.map((s) => y(s.valores[activo] ?? 0))) - 8,
          ancho,
          titulo: categorias[activo],
          filas: series.map((s, j) => ({ nombre: s.nombre, color: colorSerie(j), valor: s.valores[activo] })),
          formato
        }
      )
    ] }),
    /* @__PURE__ */ jsx2(Leyenda, { series }),
    /* @__PURE__ */ jsx2(VerDatos, { categorias, series, formato, tituloCategoria })
  ] });
}
function Sparkline({ valores = [], alto = 28, etiqueta, className = "" }) {
  const [ref, ancho] = usarAncho();
  const n = valores.length;
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const pad = 4;
  const x = (i) => pad + (n <= 1 ? 0 : i * (ancho - pad * 2) / (n - 1));
  const y = (v) => pad + (alto - pad * 2) * (1 - (v - min) / (max - min || 1));
  const camino = (desde, hasta) => valores.slice(desde, hasta).map((v, i) => `${i ? "L" : "M"}${x(i + desde).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const texto = etiqueta ?? (n ? `Tendencia: de ${formatoNumero(valores[0])} a ${formatoNumero(valores[n - 1])}` : "Sin datos");
  return /* @__PURE__ */ jsx2("div", { ref, className: `sparkline ${className}`.trim(), style: { height: alto }, children: ancho > 0 && n > 1 && /* @__PURE__ */ jsxs2("svg", { width: ancho, height: alto, role: "img", "aria-label": texto, children: [
    /* @__PURE__ */ jsx2("path", { d: camino(0, n - 1), fill: "none", stroke: "var(--grafica-apagada)", strokeWidth: 1.5, strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ jsx2("path", { d: camino(n - 2, n), fill: "none", stroke: "var(--grafica-1)", strokeWidth: 2, strokeLinecap: "round" }),
    /* @__PURE__ */ jsx2("circle", { cx: x(n - 1), cy: y(valores[n - 1]), r: 3, fill: "var(--grafica-1)", stroke: "var(--nc-surface)", strokeWidth: 1.5 })
  ] }) });
}
function BarraSegmentada({ partes = [], alta = false, formato = formatoNumero, titulo = "Distribuci\xF3n", className = "" }) {
  const [ref, ancho] = usarAncho();
  const total = partes.reduce((a, p) => a + Math.max(0, p.valor || 0), 0) || 1;
  const porcentaje = (v) => Math.round(Math.max(0, v) / total * 100);
  const entra = (p) => {
    const anchoParte = Math.max(0, p.valor) / total * ancho - 2;
    return alta && ancho > 0 && `${porcentaje(p.valor)} %`.length * 6.5 + 12 <= anchoParte;
  };
  return /* @__PURE__ */ jsxs2("div", { className: `grafica ${className}`.trim(), children: [
    /* @__PURE__ */ jsx2("div", { ref, className: `barra-segmentada${alta ? " barra-segmentada-alta" : ""}`, role: "img", "aria-label": `${titulo}: ${partes.map((p) => `${p.nombre} ${porcentaje(p.valor)} %`).join(", ")}`, children: partes.map(
      (p, i) => p.valor > 0 ? /* @__PURE__ */ jsx2("span", { "data-serie": i + 1, style: { flex: `${p.valor} 1 0`, background: colorSerie(i) }, title: `${p.nombre}: ${formato(p.valor)} (${porcentaje(p.valor)} %)`, children: entra(p) ? `${porcentaje(p.valor)} %` : null }, p.nombre) : null
    ) }),
    /* @__PURE__ */ jsx2("ul", { className: "grafica-leyenda", children: partes.map((p, i) => /* @__PURE__ */ jsxs2("li", { children: [
      /* @__PURE__ */ jsx2("span", { className: "grafica-muestra", style: { background: colorSerie(i) } }),
      p.nombre,
      !entra(p) && /* @__PURE__ */ jsxs2("span", { className: "cifra", children: [
        " ",
        porcentaje(p.valor),
        " %"
      ] })
    ] }, p.nombre)) })
  ] });
}
function TarjetaIndicador({
  etiqueta,
  valor,
  formato,
  delta,
  periodo = "vs. el per\xEDodo anterior",
  subirEsBueno = true,
  tendencia,
  className = ""
}) {
  const texto = typeof valor === "number" ? formato ? formato(valor) : Math.abs(valor) >= 1e4 ? fmtCompacto.format(valor) : fmt.format(valor) : valor;
  const sentido = delta == null || delta === 0 ? "neutro" : delta > 0 === subirEsBueno ? "bueno" : "malo";
  return /* @__PURE__ */ jsxs2("div", { className: `indicador ${className}`.trim(), children: [
    /* @__PURE__ */ jsx2("span", { className: "indicador-etiqueta", children: etiqueta }),
    /* @__PURE__ */ jsxs2("div", { className: "indicador-fila", children: [
      /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx2("div", { className: "indicador-valor", children: texto }),
        delta != null && /* @__PURE__ */ jsxs2("div", { className: "indicador-delta", "data-sentido": sentido, children: [
          /* @__PURE__ */ jsxs2("span", { className: "indicador-cambio", children: [
            delta !== 0 && /* @__PURE__ */ jsx2(Flecha, { abajo: delta < 0 }),
            conSigno(delta),
            " %"
          ] }),
          /* @__PURE__ */ jsx2("span", { children: periodo })
        ] })
      ] }),
      tendencia?.length > 1 && /* @__PURE__ */ jsx2(Sparkline, { className: "indicador-tendencia", valores: tendencia, etiqueta: `Tendencia de ${etiqueta}` })
    ] })
  ] });
}
function Tabla({
  columnas = [],
  filas = [],
  clave = "id",
  seleccionable = false,
  seleccion,
  onSeleccion,
  ordenInicial = null,
  altoMaximo,
  vacio = "No hay datos para mostrar",
  etiqueta,
  acciones,
  className = ""
}) {
  const [orden, setOrden] = useState2(ordenInicial);
  const [internos, setInternos] = useState2([]);
  const todosRef = useRef2(null);
  const elegidos = useMemo2(() => new Set(seleccion ?? internos), [seleccion, internos]);
  const cambiar = (ids) => {
    if (seleccion === void 0) setInternos(ids);
    onSeleccion?.(ids);
  };
  const ordenadas = useMemo2(() => {
    if (!orden) return filas;
    const col = columnas.find((c) => c.clave === orden.clave);
    const valor = col?.valorOrden ?? ((f) => f[orden.clave]);
    const s = orden.sentido === "asc" ? 1 : -1;
    return [...filas].sort((a, b) => {
      const va = valor(a);
      const vb = valor(b);
      if (typeof va === "number" && typeof vb === "number") return (va - vb) * s;
      return String(va ?? "").localeCompare(String(vb ?? ""), "es", { numeric: true }) * s;
    });
  }, [filas, orden, columnas]);
  const todos = filas.length > 0 && filas.every((f) => elegidos.has(f[clave]));
  const algunos = !todos && filas.some((f) => elegidos.has(f[clave]));
  useEffect2(() => {
    if (todosRef.current) todosRef.current.indeterminate = algunos;
  }, [algunos]);
  const ordenar = (c) => setOrden((o) => o?.clave === c.clave ? { clave: c.clave, sentido: o.sentido === "asc" ? "desc" : "asc" } : { clave: c.clave, sentido: c.num ? "desc" : "asc" });
  const columnasTotal = columnas.length + (seleccionable ? 1 : 0);
  return /* @__PURE__ */ jsxs2("div", { className: `tabla-contenedor ${className}`.trim(), style: altoMaximo ? { maxHeight: altoMaximo } : void 0, children: [
    seleccionable && acciones && elegidos.size > 0 && /* @__PURE__ */ jsxs2("div", { className: "tabla-acciones", children: [
      /* @__PURE__ */ jsx2("span", { className: "cifra", children: elegidos.size }),
      " ",
      elegidos.size === 1 ? "elegida" : "elegidas",
      acciones([...elegidos])
    ] }),
    /* @__PURE__ */ jsxs2("table", { className: "tabla-datos", "aria-label": etiqueta, children: [
      /* @__PURE__ */ jsx2("thead", { children: /* @__PURE__ */ jsxs2("tr", { children: [
        seleccionable && /* @__PURE__ */ jsx2("th", { className: "tabla-check", children: /* @__PURE__ */ jsx2(
          "input",
          {
            ref: todosRef,
            type: "checkbox",
            className: "casilla",
            checked: todos,
            onChange: () => cambiar(todos ? [] : filas.map((f) => f[clave])),
            "aria-label": "Elegir todas las filas"
          }
        ) }),
        columnas.map((c) => {
          const sentido = orden?.clave === c.clave ? orden.sentido === "asc" ? "ascending" : "descending" : "none";
          return /* @__PURE__ */ jsx2("th", { className: c.num ? "num" : void 0, "aria-sort": c.ordenable === false ? void 0 : sentido, style: c.ancho ? { width: c.ancho } : void 0, children: c.ordenable === false ? c.titulo : /* @__PURE__ */ jsxs2("button", { type: "button", className: "tabla-orden", onClick: () => ordenar(c), children: [
            c.titulo,
            /* @__PURE__ */ jsx2(Flecha, {})
          ] }) }, c.clave);
        })
      ] }) }),
      /* @__PURE__ */ jsx2("tbody", { children: ordenadas.length === 0 ? /* @__PURE__ */ jsx2("tr", { children: /* @__PURE__ */ jsx2("td", { className: "tabla-vacia", colSpan: columnasTotal, children: vacio }) }) : ordenadas.map((f) => {
        const id = f[clave];
        const elegida = elegidos.has(id);
        return /* @__PURE__ */ jsxs2("tr", { "aria-selected": seleccionable ? elegida : void 0, children: [
          seleccionable && /* @__PURE__ */ jsx2("td", { className: "tabla-check", children: /* @__PURE__ */ jsx2(
            "input",
            {
              type: "checkbox",
              className: "casilla",
              checked: elegida,
              onChange: () => cambiar(elegida ? [...elegidos].filter((x) => x !== id) : [...elegidos, id]),
              "aria-label": `Elegir ${f[columnas[0]?.clave] ?? id}`
            }
          ) }),
          columnas.map((c) => /* @__PURE__ */ jsx2("td", { className: c.num ? "num cifra" : void 0, children: c.render ? c.render(f) : f[c.clave] }, c.clave))
        ] }, id);
      }) })
    ] })
  ] });
}

// identidad/identidad.js
var TIPOS_VERIFICADO = ["persona", "premium", "empresa", "oficial"];
var ROTULOS_VERIFICADO = {
  persona: "Identidad verificada",
  premium: "Cuenta Premium verificada",
  empresa: "Empresa verificada",
  oficial: "Cuenta oficial de Bling"
};
var TILDE2 = "M8.2 12.4l2.6 2.6 5-5.2";
var INSIGNIAS = {
  // Roseta de 8 puntas.
  persona: {
    forma: "M15.52 3.50A4.1 4.1 0 0 1 20.50 8.48A4.1 4.1 0 0 1 20.50 15.52A4.1 4.1 0 0 1 15.52 20.50A4.1 4.1 0 0 1 8.48 20.50A4.1 4.1 0 0 1 3.50 15.52A4.1 4.1 0 0 1 3.50 8.48A4.1 4.1 0 0 1 8.48 3.50A4.1 4.1 0 0 1 15.52 3.50Z",
    desde: "var(--verificado-persona-desde, #7ab8f2)",
    medio: "var(--verificado-persona-medio, #3f8ae0)",
    hasta: "var(--verificado-persona-hasta, #2363c4)",
    desdeRespaldo: "#7ab8f2",
    medioRespaldo: "#3f8ae0",
    hastaRespaldo: "#2363c4",
    fondo: "var(--verificado-persona-medio, #3f8ae0)",
    fondoRespaldo: "#3f8ae0",
    tilde: "var(--verificado-persona-tilde, #ffffff)",
    tildeRespaldo: "#ffffff"
  },
  // Roseta de 12 puntas, más fina.
  premium: {
    forma: "M14.43 2.92A2.7 2.7 0 0 1 18.65 5.35A2.7 2.7 0 0 1 21.08 9.57A2.7 2.7 0 0 1 21.08 14.43A2.7 2.7 0 0 1 18.65 18.65A2.7 2.7 0 0 1 14.43 21.08A2.7 2.7 0 0 1 9.57 21.08A2.7 2.7 0 0 1 5.35 18.65A2.7 2.7 0 0 1 2.92 14.43A2.7 2.7 0 0 1 2.92 9.57A2.7 2.7 0 0 1 5.35 5.35A2.7 2.7 0 0 1 9.57 2.92A2.7 2.7 0 0 1 14.43 2.92Z",
    desde: "var(--verificado-premium-desde, #a56ab4)",
    medio: "var(--verificado-premium-medio, #6d3f8d)",
    hasta: "var(--verificado-premium-hasta, #3b2b6a)",
    desdeRespaldo: "#a56ab4",
    medioRespaldo: "#6d3f8d",
    hastaRespaldo: "#3b2b6a",
    fondo: "var(--verificado-premium-medio, #6d3f8d)",
    fondoRespaldo: "#6d3f8d",
    tilde: "var(--verificado-premium-tilde, #ffffff)",
    tildeRespaldo: "#ffffff"
  },
  // Cuadrado redondeado (la forma de las organizaciones), dorado (paleta Gold).
  empresa: {
    forma: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z",
    desde: "var(--verificado-empresa-desde, #f6e7b8)",
    medio: "var(--verificado-empresa-medio, #ddb866)",
    hasta: "var(--verificado-empresa-hasta, #a87b2c)",
    desdeRespaldo: "#f6e7b8",
    medioRespaldo: "#ddb866",
    hastaRespaldo: "#a87b2c",
    fondo: "var(--verificado-empresa-medio, #ddb866)",
    fondoRespaldo: "#ddb866",
    tilde: "var(--verificado-empresa-tilde, #ffffff)",
    tildeRespaldo: "#ffffff"
  },
  // Escudo, grafito.
  oficial: {
    forma: "M12 2.2l7.6 2.9a1.4 1.4 0 0 1 .9 1.3v5.1c0 4.8-3.3 8.7-8.1 10.3a1.3 1.3 0 0 1-.8 0C6.8 20.2 3.5 16.3 3.5 11.5V6.4a1.4 1.4 0 0 1 .9-1.3Z",
    desde: "var(--verificado-oficial-desde, #a9adb2)",
    medio: "var(--verificado-oficial-medio, #6b7076)",
    hasta: "var(--verificado-oficial-hasta, #3a3e43)",
    desdeRespaldo: "#a9adb2",
    medioRespaldo: "#6b7076",
    hastaRespaldo: "#3a3e43",
    fondo: "var(--verificado-oficial-medio, #6b7076)",
    fondoRespaldo: "#6b7076",
    tilde: "var(--verificado-oficial-tilde, #ffffff)",
    tildeRespaldo: "#ffffff"
  }
};
var TILDE_INSIGNIA = TILDE2;
function normalizarVerificado(valor) {
  return TIPOS_VERIFICADO.includes(valor) ? valor : null;
}
function normalizarAfiliacion(empresa) {
  if (!empresa || typeof empresa !== "object") return null;
  const nombre = String(empresa.nombre ?? "").trim();
  if (!nombre) return null;
  return {
    nombre,
    logo: empresa.logo || null,
    alias: empresa.alias || null,
    href: empresa.href || null
  };
}
function inicialesDe(texto) {
  const partes = String(texto ?? "").trim().split(/\s+/).filter(Boolean);
  return ((partes[0]?.[0] ?? "") + (partes.length > 1 ? partes[partes.length - 1][0] : "")).toUpperCase() || "?";
}

// react-src/identidad.jsx
import { useId as useId2 } from "react";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var unir = (...clases) => clases.filter(Boolean).join(" ");
function InsigniaVerificado({ tipo, tam, titulo, className }) {
  const idUnico = useId2();
  const t = normalizarVerificado(tipo);
  if (!t) return null;
  const i = INSIGNIAS[t];
  const rotulo = titulo ?? ROTULOS_VERIFICADO[t];
  const estilo = tam ? { width: tam, height: tam } : void 0;
  const id = `verificado-${t}-${idUnico.replace(/:/g, "")}`;
  return /* @__PURE__ */ jsxs3("svg", { className: unir("verificado", `verificado-${t}`, className), viewBox: "0 0 24 24", style: estilo, role: "img", "aria-label": rotulo, children: [
    /* @__PURE__ */ jsx3("title", { children: rotulo }),
    /* @__PURE__ */ jsx3("defs", { children: /* @__PURE__ */ jsxs3("linearGradient", { id, x1: "0", y1: "0", x2: "1", y2: "1", children: [
      /* @__PURE__ */ jsx3("stop", { offset: "0", style: { stopColor: i.desde } }),
      /* @__PURE__ */ jsx3("stop", { offset: "0.5", style: { stopColor: i.medio } }),
      /* @__PURE__ */ jsx3("stop", { offset: "1", style: { stopColor: i.hasta } })
    ] }) }),
    /* @__PURE__ */ jsx3("path", { d: i.forma, fill: `url(#${id})`, style: { stroke: "none" } }),
    /* @__PURE__ */ jsx3("path", { d: TILDE_INSIGNIA, fill: "none", style: { stroke: i.tilde }, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function Afiliacion({ empresa, tam, className }) {
  const e = normalizarAfiliacion(empresa);
  if (!e) return null;
  const rotulo = `Integrante de ${e.nombre}`;
  const estilo = tam ? { width: tam, height: tam, fontSize: Math.max(7, Math.round(tam * 0.45)) } : void 0;
  const contenido = e.logo ? /* @__PURE__ */ jsx3("img", { src: e.logo, alt: "", loading: "lazy" }) : /* @__PURE__ */ jsx3("span", { "aria-hidden": "true", children: inicialesDe(e.nombre).slice(0, 1) });
  const props = { className: unir("afiliacion", !e.logo && "afiliacion-inicial", className), style: estilo, title: rotulo, "aria-label": rotulo };
  return e.href ? /* @__PURE__ */ jsx3("a", { ...props, href: e.href, children: contenido }) : /* @__PURE__ */ jsx3("span", { role: "img", ...props, children: contenido });
}
function NombreVerificado({ nombre, apellido, verificado, empresa, como: Etiqueta = "span", className }) {
  const completo = [nombre, apellido].filter(Boolean).join(" ").trim() || "Sin nombre";
  return /* @__PURE__ */ jsxs3(Etiqueta, { className: unir("identidad-linea", className), children: [
    /* @__PURE__ */ jsx3("span", { className: "identidad-nombre", title: completo, children: completo }),
    /* @__PURE__ */ jsx3(InsigniaVerificado, { tipo: verificado }),
    /* @__PURE__ */ jsx3(Afiliacion, { empresa })
  ] });
}
function FotoPerfil({ foto, nombre, tam = 32, cuadrada = false, className }) {
  const estilo = { width: tam, height: tam, fontSize: Math.max(10, Math.round(tam * 0.36)) };
  return /* @__PURE__ */ jsx3("span", { className: unir("avatar", "identidad-foto", cuadrada && "identidad-foto-cuadrada", className), style: estilo, children: foto ? /* @__PURE__ */ jsx3("img", { src: foto, alt: "", loading: "lazy" }) : /* @__PURE__ */ jsx3("span", { "aria-hidden": "true", children: inicialesDe(nombre) }) });
}
var FOTO = { sm: 24, md: 32, lg: 48 };
function Identidad({
  nombre,
  apellido,
  alias,
  descripcion,
  foto,
  verificado,
  empresa,
  tam = "md",
  sinFoto = false,
  href,
  extra,
  className
}) {
  const completo = [nombre, apellido].filter(Boolean).join(" ").trim() || alias || "Sin nombre";
  const segunda = [alias ? `@${alias}` : null, descripcion || null].filter(Boolean).join(" \xB7 ");
  const Raiz = href ? "a" : "div";
  return /* @__PURE__ */ jsxs3(Raiz, { className: unir("identidad", `identidad-${FOTO[tam] ? tam : "md"}`, className), href, children: [
    sinFoto ? null : /* @__PURE__ */ jsx3(FotoPerfil, { foto, nombre: completo, tam: FOTO[tam] ?? FOTO.md, cuadrada: normalizarVerificado(verificado) === "empresa" }),
    /* @__PURE__ */ jsxs3("span", { className: "identidad-texto", children: [
      /* @__PURE__ */ jsx3(NombreVerificado, { nombre: completo, verificado, empresa: href ? { ...normalizarAfiliacion(empresa), href: null } : empresa }),
      segunda ? /* @__PURE__ */ jsx3("span", { className: "identidad-descripcion", children: segunda }) : null
    ] }),
    extra ?? null
  ] });
}

// react-src/arte.jsx
import { useEffect as useEffect3, useRef as useRef3 } from "react";

// arte/arte.js
var TIPOS_ARTE = ["ondas", "deriva", "trama", "mosaico", "haz", "corriente", "horizonte", "cinta", "agua", "puntos"];
var ROTULOS_ARTE = {
  ondas: "Ondas",
  deriva: "Deriva",
  trama: "Trama",
  mosaico: "Mosaico",
  haz: "Haz",
  corriente: "Corriente",
  horizonte: "Horizonte",
  cinta: "Cinta",
  agua: "Agua",
  puntos: "Puntos"
};
var ARTE_POR_APP = {
  bling: { tipo: "ondas", desde: "#ffcc00", hasta: "#e08600" },
  suite: { tipo: "haz", desde: "#ffcc00", hasta: "#e08600" },
  contable: { tipo: "mosaico", desde: "#e3700f", hasta: "#cf5a08" },
  jobs: { tipo: "deriva", desde: "#3b82f6", hasta: "#1f5fdb" },
  chat: { tipo: "cinta", desde: "#0f97bd", hasta: "#0a7da3" },
  cloud: { tipo: "corriente", desde: "#8790a0", hasta: "#6f7987" },
  alias: { tipo: "trama", desde: "#5a55d6", hasta: "#3a33a8" },
  social: { tipo: "agua", desde: "#9a6cf0", hasta: "#7443d2" },
  pay: { tipo: "puntos", desde: "#22a558", hasta: "#12803f" },
  shop: { tipo: "horizonte", desde: "#ea4a80", hasta: "#c62760" }
};
var aRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
var mezclar = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
var limitar = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
var suave = (a, b, v) => {
  const t = limitar((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var TAU = Math.PI * 2;
function azar(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function crearRuido(rnd) {
  const tabla = Float32Array.from({ length: 4096 }, rnd);
  const punto = (x, y) => tabla[Math.imul(x, 73) + Math.imul(y, 1031) & 4095];
  const ruido = (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    let u = x - xi;
    let v = y - yi;
    u = u * u * (3 - 2 * u);
    v = v * v * (3 - 2 * v);
    const a = punto(xi, yi);
    const c = punto(xi, yi + 1);
    const arriba = a + (punto(xi + 1, yi) - a) * u;
    return arriba + (c + (punto(xi + 1, yi + 1) - c) * u - arriba) * v;
  };
  const nube = (x, y) => ruido(x, y) * 0.55 + ruido(x * 2.1 + 9, y * 2.1 + 4) * 0.3 + ruido(x * 4.3 + 2, y * 4.3 + 17) * 0.15;
  return { ruido, nube };
}
function paleta(desde, hasta, claro) {
  const d = aRgb(desde);
  const h = aRgb(hasta);
  const blanco = [255, 255, 255];
  const negro = [3, 3, 4];
  const base = claro ? mezclar(blanco, d, 0.05) : mezclar(negro, h, 0.05);
  const bajo = claro ? mezclar(d, blanco, 0.35) : h;
  const alto = claro ? mezclar(h, negro, 0.12) : mezclar(d, blanco, 0.62);
  const medio = d;
  const fuerza = claro ? 0.8 : 1;
  const tono = (v, a = 1) => {
    const c = v < 0.5 ? mezclar(bajo, medio, v * 2) : mezclar(medio, alto, v * 2 - 1);
    return `rgba(${c[0]},${c[1]},${c[2]},${limitar(a * fuerza).toFixed(3)})`;
  };
  return { base, tono, claro, rgb: (v) => v < 0.5 ? mezclar(bajo, medio, v * 2) : mezclar(medio, alto, v * 2 - 1), fuerza };
}
var resplandor = (c, p, x, y, r, v, a) => {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  for (const [t, k] of [[0, 1], [0.25, 0.56], [0.5, 0.25], [0.75, 0.06], [1, 0]]) g.addColorStop(t, p.tono(v, a * k));
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
};
function porPixel(c, p, A, L, escala2, f) {
  const w = Math.max(1, Math.round(A * escala2));
  const h = Math.max(1, Math.round(L * escala2));
  const hoja = document.createElement("canvas");
  hoja.width = w;
  hoja.height = h;
  const hc = hoja.getContext("2d");
  const img = hc.createImageData(w, h);
  const rampa = Array.from({ length: 65 }, (_, i) => p.rgb(i / 64));
  const sal = [0, 0];
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i += 4) {
      f(x / escala2, y / escala2, sal);
      if (sal[1] <= 0) continue;
      const col = rampa[Math.round(limitar(sal[0]) * 64)];
      img.data[i] = col[0];
      img.data[i + 1] = col[1];
      img.data[i + 2] = col[2];
      img.data[i + 3] = limitar(sal[1] * p.fuerza) * 255;
    }
  }
  hc.putImageData(img, 0, 0);
  c.drawImage(hoja, 0, 0, A, L);
}
var DIBUJOS = {
  /* Una grilla ordenada que se va soltando. */
  deriva(c, p, A, L, { rnd, nube }) {
    const paso = 13;
    for (let y = L + paso; y > -paso; y -= paso) {
      const suelto = suave(0.72, 0.1, y / L);
      for (let x = paso / 2; x < A + paso; x += paso) {
        if (rnd() < 0.8 * suelto) continue;
        const px = x + (rnd() - 0.5) * suelto * paso * 3;
        const py = y + (rnd() - 0.5) * suelto * paso * 3;
        const lado = paso * (0.62 - rnd() * 0.14 * suelto);
        const n = nube(px / 90, py / 90);
        const v = limitar(n * 0.95 + (rnd() - 0.35) * 0.6);
        const a = (0.3 + v * 0.75) * (0.35 + 0.65 * suave(1.02, 0.66, y / L));
        const llena = rnd() < 0.24;
        c.save();
        c.translate(px, py);
        c.rotate((rnd() - 0.5) * suelto * 1.5);
        if (llena && v > 0.5 && !p.claro) resplandor(c, p, 0, 0, lado * 1.5, 0.5, 0.3 * a);
        c.beginPath();
        if (c.roundRect) c.roundRect(-lado / 2, -lado / 2, lado, lado, lado * 0.28);
        else c.rect(-lado / 2, -lado / 2, lado, lado);
        if (llena) {
          c.fillStyle = p.tono(v + 0.2, a);
          c.fill();
        } else {
          c.strokeStyle = p.tono(v, a * 0.9);
          c.lineWidth = 1;
          c.stroke();
        }
        c.restore();
      }
    }
  },
  /* Medios tonos de puntitos cuadrados, como una imagen impresa. */
  trama(c, p, A, L, { nube }) {
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const paso = 5;
    for (let j = 0, y = 1; y < L; y += paso, j++) {
      const caida = 0.5 + 0.5 * suave(1, 0.15, y / L);
      for (let i = 0, x = 1; x < A; x += paso, i++) {
        const d = (0.12 + 0.88 * suave(0.27, 0.62, nube(x / 105, y / 105))) * caida;
        if (d * 1.06 < (BAYER[j % 4 * 4 + i % 4] + 0.5) / 16) continue;
        c.fillStyle = p.tono(0.35 + d * 0.75, 0.4 + d * 0.6);
        c.fillRect(x, y, 2.8, 2.8);
      }
    }
  },
  /* Casilleros encendidos sobre una cuadrícula fina, con cruces. */
  mosaico(c, p, A, L, { rnd, nube }) {
    const paso = 26;
    resplandor(c, p, A * 0.6, L * 0.08, Math.max(A * 1.3, L * 0.5), 0.1, p.claro ? 0.22 : 0.42);
    c.strokeStyle = p.tono(0.6, 0.09);
    c.lineWidth = 1;
    c.beginPath();
    for (let x = 0.5; x < A; x += paso) c.moveTo(x, 0), c.lineTo(x, L);
    for (let y = 0.5; y < L; y += paso) c.moveTo(0, y), c.lineTo(A, y);
    c.stroke();
    for (let y = 0; y < L; y += paso) {
      const caida = 0.25 + 0.75 * suave(1, 0.2, y / L);
      for (let x = 0; x < A; x += paso) {
        const n = nube(x / 95 + 3, y / 95);
        const azarCelda = rnd();
        if (n > 0.52 && azarCelda < 0.82) {
          c.fillStyle = p.tono(0.2 + (n - 0.5) * 2 + azarCelda * 0.15, (0.1 + (n - 0.52) * 2.4) * caida);
          c.fillRect(x + 1, y + 1, paso - 1, paso - 1);
        }
        if (rnd() < 0.045) {
          c.strokeStyle = p.tono(0.85, 0.45 * caida);
          c.strokeRect(x + 0.5, y + 0.5, paso, paso);
        } else if (rnd() < 0.045) {
          c.strokeStyle = p.tono(1, 0.7 * caida);
          c.beginPath();
          c.moveTo(x - 3, y + 0.5), c.lineTo(x + 4, y + 0.5);
          c.moveTo(x + 0.5, y - 3), c.lineTo(x + 0.5, y + 4);
          c.stroke();
        }
      }
    }
  },
  /* Muchas líneas que salen de un punto y terminan en una sola luz. */
  haz(c, p, A, L) {
    const ox = A * 0.97;
    const oy = -4;
    const borde = Math.max(5, A * 0.035);
    const n = Math.round(limitar(A / 7, 24, 64));
    c.globalCompositeOperation = p.claro ? "source-over" : "lighter";
    const trazo = (x, ancho, v, a) => {
      const g = c.createLinearGradient(0, 0, 0, L);
      g.addColorStop(0, p.tono(v, a));
      g.addColorStop(0.35, p.tono(v, a * 0.75));
      g.addColorStop(1, p.tono(v, a * 0.12));
      c.strokeStyle = g;
      c.lineWidth = ancho;
      c.beginPath();
      c.moveTo(ox, oy);
      c.bezierCurveTo(A * 0.45, L * 0.012, x, L * 0.02, x, L * 0.16 + x / A * L * 0.3);
      c.lineTo(x * 0.92, L);
      c.stroke();
    };
    for (let i = 1; i < n; i++) trazo(borde + (A * 0.86 - borde) * (i / n) ** 1.12, 1, 0.12, 0.85 * (1 - i / n * 0.72));
    for (const [ancho, v, a] of [[18, 0, 0.12], [9, 0.05, 0.24], [3.5, 0.4, 0.65], [1.4, 1, 0.95]]) {
      c.strokeStyle = p.tono(v, a);
      const g = c.createLinearGradient(0, 0, 0, L);
      g.addColorStop(0, p.tono(v, a * 0.7));
      g.addColorStop(0.5, p.tono(v, a));
      g.addColorStop(1, p.tono(v, a * 0.45));
      c.strokeStyle = g;
      c.lineWidth = ancho;
      c.beginPath();
      c.moveTo(ox, oy);
      c.bezierCurveTo(A * 0.45, L * 0.012, borde, L * 0.02, borde, L * 0.16);
      c.lineTo(borde, L);
      c.stroke();
    }
    resplandor(c, p, ox, 0, A * 0.9, 0.05, 0.6);
    resplandor(c, p, ox, 0, A * 0.22, 1, 0.9);
  },
  /* Hilos que siguen un mismo viento. */
  corriente(c, p, A, L, { rnd, ruido }) {
    const hilos = Math.round(limitar(A * L / 52, 400, 6500));
    c.lineWidth = 0.8;
    for (let i = 0; i < hilos; i++) {
      let x = rnd() * A;
      let y = rnd() * L;
      const brillo = ruido(x / 120 + 31, y / 170 + 7);
      const caida = 0.35 + 0.65 * suave(1, 0.1, y / L);
      c.strokeStyle = p.tono(brillo * 1.15, (0.1 + brillo * brillo * 0.7) * caida);
      c.beginPath();
      c.moveTo(x, y);
      for (let k = 0; k < 20; k++) {
        const t = ruido(x / 130, y / 190) * TAU * 1.1;
        x += Math.cos(t) * 6;
        y += Math.sin(t) * 6;
        c.lineTo(x, y);
      }
      c.stroke();
    }
  },
  /* El borde de un planeta que se enciende. */
  horizonte(c, p, A, L, { rnd }) {
    const r = Math.max(A * 1.7, L * 1.1);
    const cima = L * (L > A ? 0.16 : 0.34);
    const arco = (y) => {
      c.beginPath();
      c.arc(A / 2, y - r, r, 0, TAU);
    };
    for (let i = 0; i < A * L / 5200; i++) {
      c.fillStyle = p.tono(1, 0.08 + rnd() * 0.3);
      c.fillRect(rnd() * A, rnd() * cima, 1, 1);
    }
    c.save();
    c.beginPath();
    c.rect(0, 0, A, L);
    c.arc(A / 2, cima - r, r, 0, TAU, true);
    c.clip();
    const g = c.createLinearGradient(0, cima - 30, 0, L);
    g.addColorStop(0, p.tono(0.35, p.claro ? 0.5 : 0.66));
    g.addColorStop(0.4, p.tono(0.1, 0.24));
    g.addColorStop(1, p.tono(0, 0));
    c.fillStyle = g;
    c.fillRect(0, 0, A, L);
    for (let x = rnd() * 6; x < A; x += 3 + rnd() * 6) {
      const gl = c.createLinearGradient(0, cima - 30, 0, L * 0.8);
      const a = 0.05 + rnd() * 0.17;
      gl.addColorStop(0, p.tono(0.75, a));
      gl.addColorStop(1, p.tono(0.5, 0));
      c.fillStyle = gl;
      c.fillRect(x, 0, 1, L);
    }
    c.restore();
    c.lineWidth = 1;
    for (const [k, a] of [[0.09, 0.22], [0.2, 0.3], [0.42, 0.18], [0.66, 0.1]]) {
      c.strokeStyle = p.tono(0.6, a);
      arco(cima + (L - cima) * k);
      c.stroke();
    }
    for (const [ancho, v, a] of [[9, 0.4, 0.13], [4, 0.6, 0.28], [1.3, 1, 0.95]]) {
      c.strokeStyle = p.tono(v, a);
      c.lineWidth = ancho;
      arco(cima);
      c.stroke();
    }
  },
  /* El sonido de la campana: anillos de grano que se alejan. */
  ondas(c, p, A, L, { rnd, ruido, densidad }) {
    const cx = A * 0.2;
    const cy = L * 0.13;
    const paso = limitar(Math.min(A, L) * 0.2, 30, 62);
    const centro = paso * 0.85;
    const escala2 = Math.min(densidad, Math.sqrt(14e5 / (A * L)));
    porPixel(c, p, A, L, escala2, (x, y, sal) => {
      const d = Math.hypot(x - cx, y - cy);
      let lleno = 0;
      if (d < centro) lleno = 0.25 + 0.6 * limitar(0.5 - (y - cy) / (centro * 2));
      else if (d > paso * 1.4) {
        const fase = d / paso;
        const anillo = Math.floor(fase);
        const dentro = Math.abs(fase - anillo - 0.5);
        const ancho = 0.17 + 0.07 * Math.sin(anillo * 2.4);
        if (dentro < ancho) {
          const tenue = 0.35 + 0.65 * ruido(anillo * 1.7 + 5, 3);
          lleno = tenue * (0.62 - 0.3 * suave(0, L * 0.95, d)) * suave(ancho, ancho * 0.7, dentro);
        }
      }
      const g = rnd();
      sal[1] = g < lleno ? 0.35 + rnd() * 0.65 : g > 0.9994 ? 0.3 : 0;
      sal[0] = 0.35 + lleno * 0.9;
    });
  },
  /* Un manojo de hilos que se junta y se abre. */
  cinta(c, p, A, L, { rnd }) {
    const n = 84;
    const fase = rnd() * 0.5;
    c.globalCompositeOperation = p.claro ? "source-over" : "lighter";
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const filo = Math.abs(Math.sin(u * 9.5 + 0.6)) ** 5;
      const a = 0.14 + 0.5 * filo + (i === 0 || i === n - 1 ? 0.25 : 0);
      c.strokeStyle = p.tono(u * 0.72 + filo * 0.28, a);
      c.lineWidth = 0.7 + filo * 0.9;
      c.beginPath();
      for (let k = 0; k <= 90; k++) {
        const t = k / 90;
        const eje = A * (0.5 + 0.24 * Math.sin(t * 7.2 + 0.7 + fase) + 0.05 * Math.sin(t * 13));
        const abre = A * (0.16 + 0.62 * Math.abs(Math.cos(t * 3.3 + 0.1)) ** 1.8);
        const giro = (u - 0.5) * abre + Math.sin(t * 6 + u * 2.6) * A * 0.045;
        c.lineTo(eje + giro, t * L);
      }
      c.stroke();
    }
  },
  /* La luz en el fondo del agua. */
  agua(c, p, A, L, { nube, ruido, densidad }) {
    const escala2 = Math.min(densidad * 0.6, Math.sqrt(42e4 / (A * L)));
    porPixel(c, p, A, L, escala2, (x, y, sal) => {
      const wx = (nube(x / 75, y / 75) - 0.5) * 95;
      const wy = (nube(x / 75 + 40, y / 75 + 12) - 0.5) * 95;
      const r1 = 1 - Math.abs(ruido((x + wx) / 48, (y + wy) / 48) * 2 - 1);
      const r2 = 1 - Math.abs(ruido((x - wy) / 62 + 70, (y + wx) / 62 + 8) * 2 - 1);
      const luz = limitar(r1 ** 15 * 0.85 + r2 ** 17 * 0.7);
      const fondo = ruido(x / 110 + 5, y / 110 + 60);
      const caida = 0.4 + 0.6 * suave(1, 0.05, y / L);
      sal[0] = 0.1 + luz * 0.85;
      sal[1] = (0.06 + fondo * 0.22 + luz * 0.8) * caida;
    });
  },
  /* Puntos que crecen donde pasa algo; algunos, marcados. */
  puntos(c, p, A, L, { rnd, nube }) {
    const paso = 13;
    resplandor(c, p, A * 0.3, L * 0.18, Math.max(A, L * 0.42), 0, p.claro ? 0.16 : 0.3);
    for (let y = paso / 2; y < L; y += paso) {
      const caida = 0.3 + 0.7 * suave(1, 0.15, y / L);
      for (let x = paso / 2; x < A; x += paso) {
        const d = suave(0.34, 0.72, nube(x / 100 + 12, y / 170)) * caida;
        c.fillStyle = p.tono(d * 0.95, 0.16 + d * 0.84);
        c.beginPath();
        c.arc(x, y, 0.7 + d * 2.3, 0, TAU);
        c.fill();
        if (rnd() < 0.012 + d * 0.045) {
          c.strokeStyle = p.tono(0.8, 0.3 + d * 0.45);
          c.lineWidth = 1;
          c.beginPath();
          c.arc(x, y, paso * 0.74, 0, TAU);
          c.stroke();
        }
      }
    }
  }
};
var SIN_GIRAR = /* @__PURE__ */ new Set(["horizonte"]);
function calmar(c, p, w, h, calma) {
  if (calma !== "texto" && calma !== "centro") return;
  const [r, g, b] = p.base;
  const capa = (a) => `rgba(${r},${g},${b},${a})`;
  let d;
  if (calma === "centro") {
    d = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    d.addColorStop(0, capa(0.9));
    d.addColorStop(0.45, capa(0.78));
    d.addColorStop(1, capa(0));
    c.save();
    c.translate(w / 2, h / 2);
    c.scale(Math.min(w * 0.62, 420), h > w * 1.5 ? Math.min(h * 0.24, 130) : Math.min(h * 0.72, 260));
    c.fillStyle = d;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
    return;
  }
  d = w > h * 1.15 ? c.createLinearGradient(0, 0, w, 0) : c.createLinearGradient(0, h, 0, 0);
  d.addColorStop(0, capa(0.92));
  d.addColorStop(0.45, capa(0.84));
  d.addColorStop(0.8, capa(0));
  c.fillStyle = d;
  c.fillRect(0, 0, w, h);
}
var ES_HEX = /^#[0-9a-f]{6}$/i;
function resolverArte({ app, tipo, desde, hasta, modo = "oscuro", calma = "ninguna", semilla = 7 } = {}) {
  const deApp = ARTE_POR_APP[app] ?? ARTE_POR_APP.bling;
  const d = ES_HEX.test(desde ?? "") ? desde : deApp.desde;
  return {
    tipo: TIPOS_ARTE.includes(tipo) ? tipo : deApp.tipo,
    desde: d,
    hasta: ES_HEX.test(hasta ?? "") ? hasta : d === deApp.desde ? deApp.hasta : d,
    modo: modo === "claro" ? "claro" : "oscuro",
    calma,
    semilla
  };
}
function baseArte(opciones) {
  const o = resolverArte(opciones);
  return `rgb(${paleta(o.desde, o.hasta, o.modo === "claro").base.join(",")})`;
}
function pintarArte(canvas, { ancho, alto, densidad = 1, ...opciones }) {
  const o = resolverArte(opciones);
  const w = Math.round(ancho);
  const h = Math.round(alto);
  if (w < 2 || h < 2) return;
  const dpr = Math.min(densidad, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const c = canvas.getContext("2d");
  const p = paleta(o.desde, o.hasta, o.modo === "claro");
  const rnd = azar(o.semilla * 7919 + 13);
  const girado = w > h && !SIN_GIRAR.has(o.tipo);
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = `rgb(${p.base.join(",")})`;
  c.fillRect(0, 0, w, h);
  c.save();
  const invertir = o.tipo === "deriva" && o.calma === "texto";
  if (girado) c.transform(0, 1, invertir ? 1 : -1, 0, invertir ? 0 : w, 0);
  else if (invertir) c.transform(1, 0, 0, -1, 0, h);
  DIBUJOS[o.tipo](c, p, girado ? h : w, girado ? w : h, { rnd, ...crearRuido(rnd), densidad: dpr });
  c.restore();
  calmar(c, p, w, h, o.calma);
}
function montarArte(elemento, opciones = {}) {
  let o = { ...opciones };
  const canvas = document.createElement("canvas");
  canvas.className = "arte-lienzo";
  canvas.setAttribute("aria-hidden", "true");
  elemento.prepend(canvas);
  let espera = 0;
  let visible = typeof IntersectionObserver === "undefined";
  let pintado = "";
  const pintar = () => {
    if (!visible) return;
    const ancho = canvas.clientWidth;
    const alto = canvas.clientHeight;
    const densidad = window.devicePixelRatio || 1;
    const clave = JSON.stringify([ancho, alto, densidad, resolverArte(o)]);
    if (clave === pintado || ancho < 2 || alto < 2) return;
    pintado = clave;
    try {
      const { escala: escala2 = 1 } = o;
      pintarArte(canvas, { ...o, ancho: ancho / escala2, alto: alto / escala2, densidad: densidad * escala2 });
      canvas.dataset.listo = "";
    } catch {
    }
  };
  const vestir = () => {
    elemento.classList.add("arte");
    elemento.dataset.modo = resolverArte(o).modo;
    elemento.style.setProperty("--arte-base", baseArte(o));
  };
  const medidas = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => {
    clearTimeout(espera);
    espera = setTimeout(pintar, pintado ? 140 : 0);
  });
  const vista = visible ? null : new IntersectionObserver(
    (entradas) => {
      if (!entradas.some((e) => e.isIntersecting)) return;
      visible = true;
      vista.disconnect();
      pintar();
    },
    { rootMargin: "200px" }
  );
  vestir();
  medidas?.observe(canvas);
  if (!medidas) pintar();
  vista?.observe(elemento);
  return {
    actualizar(nuevas) {
      o = { ...o, ...nuevas };
      vestir();
      pintar();
    },
    destruir() {
      clearTimeout(espera);
      medidas?.disconnect();
      vista?.disconnect();
      canvas.remove();
    }
  };
}
var ACHICAR = /* @__PURE__ */ new Set(["mosaico"]);
var LADOS = ["arriba", "abajo", "derecha"];
function fondoClaro(elemento) {
  for (let e = elemento.parentElement; e; e = e.parentElement) {
    const [r, g, b, a = 1] = (getComputedStyle(e).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
    if (r !== void 0 && a > 0.5) {
      const tope = getComputedStyle(e).backgroundColor.startsWith("color(") ? 1 : 255;
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / tope > 0.5;
    }
  }
  return true;
}
function montarDetalle(elemento, { lado = "arriba", ...opciones } = {}) {
  const modo = () => fondoClaro(elemento) ? "claro" : "oscuro";
  elemento.classList.add("arte-detalle");
  elemento.dataset.lado = LADOS.includes(lado) ? lado : "arriba";
  elemento.setAttribute("aria-hidden", "true");
  const escala2 = ACHICAR.has(resolverArte(opciones).tipo) ? 0.5 : 1;
  const arte = montarArte(elemento, { ...opciones, escala: escala2, calma: "ninguna", modo: modo() });
  let espera = 0;
  const alCambiar = () => {
    clearTimeout(espera);
    espera = setTimeout(() => arte.actualizar({ modo: modo() }), 250);
  };
  const tema = typeof MutationObserver === "undefined" ? null : new MutationObserver(alCambiar);
  for (const n of [document.documentElement, document.body]) {
    if (n) tema?.observe(n, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-tema"] });
  }
  return {
    actualizar(nuevas) {
      arte.actualizar(nuevas);
    },
    destruir() {
      clearTimeout(espera);
      tema?.disconnect();
      arte.destruir();
    }
  };
}

// react-src/arte.jsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function Arte({ app, tipo, desde, hasta, modo, calma, semilla, encender = false, como: Etiqueta = "div", className, style, children, ...resto }) {
  const ref = useRef3(null);
  const montado = useRef3(null);
  const opciones = { app, tipo, desde, hasta, modo, calma, semilla };
  useEffect3(() => {
    montado.current = montarArte(ref.current, opciones);
    return () => montado.current.destruir();
  }, []);
  useEffect3(() => {
    montado.current.actualizar(opciones);
  }, [app, tipo, desde, hasta, modo, calma, semilla]);
  return /* @__PURE__ */ jsx4(
    Etiqueta,
    {
      ...resto,
      ref,
      className: ["arte", className].filter(Boolean).join(" "),
      style: { "--arte-base": baseArte(opciones), ...style },
      "data-modo": resolverArte(opciones).modo,
      "data-encender": encender ? "" : void 0,
      children
    }
  );
}
function ArteDetalle({ app, tipo, desde, hasta, semilla, lado = "arriba", className, style }) {
  const ref = useRef3(null);
  useEffect3(() => {
    const detalle = montarDetalle(ref.current, { app, tipo, desde, hasta, semilla, lado });
    return () => detalle.destruir();
  }, [app, tipo, desde, hasta, semilla, lado]);
  return /* @__PURE__ */ jsx4("span", { ref, "aria-hidden": "true", className: ["arte", "arte-detalle", className].filter(Boolean).join(" "), "data-lado": lado, style });
}
function TirasApps({ apps, actual, href, onElegir, modo, className }) {
  return /* @__PURE__ */ jsx4("nav", { className: ["arte-tiras", className].filter(Boolean).join(" "), "aria-label": "Apps de Bling", children: apps.filter((app) => ICONOS_APPS[app]).map((app) => /* @__PURE__ */ jsxs4(
    Arte,
    {
      app,
      modo,
      calma: "centro",
      como: href ? "a" : "button",
      ...href ? { href: href(app) } : { type: "button" },
      onClick: onElegir ? () => onElegir(app) : void 0,
      "aria-current": app === actual ? "true" : void 0,
      className: "arte-tira",
      children: [
        /* @__PURE__ */ jsx4(IconoApp, { app, tam: 32 }),
        /* @__PURE__ */ jsx4("span", { className: "arte-tira-nombre", children: ICONOS_APPS[app].nombre.replace(/^Bling /, "") })
      ]
    },
    app
  )) });
}

// react-src/index.jsx
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function Logo({ alto = 28, titulo = marca_default.nombre, className, style }) {
  const [, , w, h] = VIEWBOX.split(" ").map(Number);
  return /* @__PURE__ */ jsx5(
    "svg",
    {
      viewBox: VIEWBOX,
      height: alto,
      width: alto * w / h,
      role: "img",
      "aria-label": titulo,
      className,
      style,
      dangerouslySetInnerHTML: { __html: `<title>${titulo}</title>${LOGO_SVG}` }
    }
  );
}
var ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
var escapar = (texto) => String(texto).replace(/[&<>"]/g, (c) => ESCAPES[c]);
function IconoApp({ app, tam = 24, titulo, className, style }) {
  const idUnico = useId3().replace(/[^\w-]/g, "");
  const icono = ICONOS_APPS[app];
  if (!icono) return null;
  const cuerpo = icono.cuerpo.replaceAll(ID_ICONO, `icono-${app}-${idUnico}`);
  const accesible = titulo ? { role: "img", "aria-label": titulo } : { "aria-hidden": true };
  return /* @__PURE__ */ jsx5(
    "svg",
    {
      viewBox: icono.viewBox,
      width: tam,
      height: tam,
      fill: "none",
      className,
      style,
      ...accesible,
      dangerouslySetInnerHTML: { __html: (titulo ? `<title>${escapar(titulo)}</title>` : "") + cuerpo }
    }
  );
}
var HIJOS = { rayas: 12, barras: 5, puntos: 3, onda: 2, anillo: 0, linea: 0 };
function Cargador({ variante = "rayas", tam = "md", deMarca = false, etiqueta = "Cargando", className = "" }) {
  const clases = ["cargador", `cargador-${variante}`, tam === "sm" && "cargador-sm", tam === "lg" && "cargador-lg", deMarca && "cargador-marca", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx5("span", { className: clases, role: "status", "aria-label": etiqueta, children: Array.from({ length: HIJOS[variante] ?? 0 }, (_, i) => /* @__PURE__ */ jsx5("i", {}, i)) });
}
function PantallaDeCarga({ mensaje, variante = "rayas" }) {
  return /* @__PURE__ */ jsxs5(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      style: { minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "var(--esp-6, 24px)", background: "var(--color-bg)", color: "var(--color-ink)" },
      children: [
        /* @__PURE__ */ jsx5(Logo, { alto: 36 }),
        /* @__PURE__ */ jsx5(Cargador, { variante, tam: "lg", deMarca: true, etiqueta: mensaje || "Cargando" }),
        mensaje ? /* @__PURE__ */ jsx5("p", { style: { fontSize: 14, color: "var(--color-muted)", margin: 0 }, children: mensaje }) : null
      ]
    }
  );
}
var TIPOS = [
  { id: "bug", nombre: "Algo falla" },
  { id: "suggestion", nombre: "Sugerencia" },
  { id: "other", nombre: "Otro" }
];
var MAX_IMAGEN = 5 * 1024 * 1024;
var FORMATOS = ["image/jpeg", "image/png", "image/webp"];
function metaDelEntorno(app) {
  if (typeof window === "undefined") return { app };
  const ua = navigator.userAgent;
  const navegador = /Edg\//.test(ua) ? "Edge" : /OPR\/|Opera/.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Otro";
  const sistema = /Android/.test(ua) ? "Android" : /iPhone|iPad/.test(ua) ? "iOS" : /Win/.test(ua) ? "Windows" : /Mac/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Otro";
  const html = document.documentElement;
  return {
    app,
    route: window.location.pathname,
    browser: navegador,
    os: sistema,
    resolution: `${window.screen.width}x${window.screen.height}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    theme: ["light", "dark", "amoled", "corporate", "horizon", "daltonico"].find((t) => html.classList.contains(t)) || "desconocido",
    language: navigator.language,
    user_agent: ua,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
}
async function errorDeRespuesta(res, porDefecto) {
  if (res.status === 429) return "Enviaste varios reportes seguidos. Esper\xE1 un minuto y prob\xE1 de nuevo.";
  try {
    const cuerpo = await res.json();
    if (typeof cuerpo.detail === "string") return cuerpo.detail;
  } catch {
  }
  return porDefecto;
}
function crearClienteReportes(apiBase = "") {
  const base = apiBase.replace(/\/$/, "");
  return {
    async subirImagen(archivo) {
      const datos = new FormData();
      datos.append("file", archivo);
      const res = await fetch(`${base}/api/v1/reports/upload-image`, { method: "POST", body: datos, credentials: "include" });
      if (!res.ok) throw new Error(await errorDeRespuesta(res, "No pudimos subir la imagen."));
      return (await res.json()).url;
    },
    async enviar(reporte) {
      const res = await fetch(`${base}/api/v1/reports`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reporte),
        credentials: "include"
      });
      if (!res.ok) throw new Error(await errorDeRespuesta(res, "No pudimos enviar el reporte. Prob\xE1 de nuevo en un rato."));
      return res.json().catch(() => ({}));
    }
  };
}
function ReportarProblema({ abierto, onCerrar, app, cliente, tipoInicial = "bug", pedirEmail = false, emailInicial = "" }) {
  const id = useId3();
  const [tipo, setTipo] = useState3(tipoInicial);
  const [titulo, setTitulo] = useState3("");
  const [descripcion, setDescripcion] = useState3("");
  const [email, setEmail] = useState3(emailInicial);
  const [imagen, setImagen] = useState3(null);
  const [vista, setVista] = useState3(null);
  const [error, setError] = useState3("");
  const [enviando, setEnviando] = useState3(false);
  const [enviado, setEnviado] = useState3(false);
  const archivoRef = useRef4(null);
  const primerCampo = useRef4(null);
  useEffect4(() => {
    if (!abierto) return void 0;
    const alTeclear = (e) => e.key === "Escape" && !enviando && cerrar();
    document.addEventListener("keydown", alTeclear);
    return () => document.removeEventListener("keydown", alTeclear);
  });
  useEffect4(() => {
    if (!abierto || enviado) return void 0;
    const t = setTimeout(() => primerCampo.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [abierto, enviado]);
  useEffect4(() => () => vista && URL.revokeObjectURL(vista), [vista]);
  if (!abierto) return null;
  function reiniciar() {
    setTipo(tipoInicial);
    setTitulo("");
    setDescripcion("");
    setImagen(null);
    setVista(null);
    setError("");
    setEnviado(false);
  }
  function cerrar() {
    reiniciar();
    onCerrar();
  }
  function elegirImagen(e) {
    const archivo = e.target.files?.[0];
    e.target.value = "";
    if (!archivo) return;
    if (!FORMATOS.includes(archivo.type)) return setError("La imagen tiene que ser JPG, PNG o WebP.");
    if (archivo.size > MAX_IMAGEN) return setError("La imagen no puede pasar de 5 MB.");
    setError("");
    setImagen(archivo);
    setVista(URL.createObjectURL(archivo));
  }
  const tituloOk = titulo.trim().length >= 5;
  const descripcionOk = descripcion.trim().length >= 10;
  const emailOk = !pedirEmail || !email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const listo = tituloOk && descripcionOk && emailOk && !enviando;
  async function enviar(e) {
    e.preventDefault();
    if (!listo) return;
    setEnviando(true);
    setError("");
    try {
      const evidencias = imagen ? [await cliente.subirImagen(imagen)] : void 0;
      await cliente.enviar({
        type: tipo,
        title: titulo.trim(),
        description: descripcion.trim(),
        email: pedirEmail && email.trim() ? email.trim() : void 0,
        evidence_urls: evidencias,
        meta: metaDelEntorno(app)
      });
      setEnviado(true);
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "No pudimos enviar el reporte.");
    } finally {
      setEnviando(false);
    }
  }
  const etiqueta = { display: "block", fontSize: 13, fontWeight: 500, marginBottom: "var(--esp-1, 4px)", color: "var(--color-ink)" };
  const ayuda = { fontSize: 12, color: "var(--color-muted)", marginTop: "var(--esp-1, 4px)" };
  return /* @__PURE__ */ jsx5(
    "div",
    {
      className: "velo",
      style: { position: "fixed", inset: 0, zIndex: 1e3, display: "flex", alignItems: "center", justifyContent: "center", padding: "var(--esp-4, 16px)" },
      onMouseDown: (e) => e.target === e.currentTarget && !enviando && cerrar(),
      children: /* @__PURE__ */ jsxs5(
        "div",
        {
          className: "modal",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": `${id}-t`,
          style: { boxSizing: "border-box", width: "100%", maxWidth: 480, maxHeight: "calc(100dvh - 32px)", overflowY: "auto", padding: "var(--esp-6, 24px)", color: "var(--color-ink)" },
          children: [
            /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--esp-3, 12px)", marginBottom: "var(--esp-4, 16px)" }, children: [
              /* @__PURE__ */ jsx5("h2", { id: `${id}-t`, style: { margin: 0, fontSize: 17, fontWeight: 600 }, children: enviado ? "\xA1Gracias!" : "Reportar un problema" }),
              /* @__PURE__ */ jsx5("button", { type: "button", className: "boton boton-fantasma boton-icono boton-compacto", onClick: cerrar, disabled: enviando, "aria-label": "Cerrar", children: /* @__PURE__ */ jsx5("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx5("path", { d: "M18 6 6 18M6 6l12 12" }) }) })
            ] }),
            enviado ? /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("p", { style: { margin: "0 0 16px", fontSize: 14 }, children: "Recibimos tu reporte. Lo revisa el equipo y, si dejaste un correo o ten\xE9s sesi\xF3n iniciada, te escribimos cuando haya novedades." }),
              /* @__PURE__ */ jsxs5("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
                /* @__PURE__ */ jsx5("button", { type: "button", className: "boton boton-secundario", onClick: reiniciar, children: "Enviar otro" }),
                /* @__PURE__ */ jsx5("button", { type: "button", className: "boton boton-primario", onClick: cerrar, children: "Listo" })
              ] })
            ] }) : /* @__PURE__ */ jsxs5("form", { onSubmit: enviar, noValidate: true, children: [
              /* @__PURE__ */ jsx5("div", { role: "radiogroup", "aria-label": "Tipo de reporte", style: { display: "flex", gap: "var(--esp-2, 8px)", marginBottom: "var(--esp-4, 16px)" }, children: TIPOS.map((t) => /* @__PURE__ */ jsx5(
                "button",
                {
                  type: "button",
                  role: "radio",
                  "aria-checked": tipo === t.id,
                  className: `boton boton-compacto ${tipo === t.id ? "boton-primario" : "boton-secundario"}`,
                  style: { flex: 1 },
                  onClick: () => setTipo(t.id),
                  children: t.nombre
                },
                t.id
              )) }),
              /* @__PURE__ */ jsxs5("div", { style: { marginBottom: 12 }, children: [
                /* @__PURE__ */ jsx5("label", { htmlFor: `${id}-titulo`, style: etiqueta, children: "T\xEDtulo" }),
                /* @__PURE__ */ jsx5(
                  "input",
                  {
                    ref: primerCampo,
                    id: `${id}-titulo`,
                    className: "campo",
                    style: { width: "100%", boxSizing: "border-box" },
                    value: titulo,
                    maxLength: 100,
                    onChange: (e) => setTitulo(e.target.value),
                    placeholder: tipo === "suggestion" ? "Ej.: poder exportar a Excel" : "Ej.: no me llega el c\xF3digo de verificaci\xF3n"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs5("div", { style: { marginBottom: 12 }, children: [
                /* @__PURE__ */ jsx5("label", { htmlFor: `${id}-desc`, style: etiqueta, children: "Detalle" }),
                /* @__PURE__ */ jsx5(
                  "textarea",
                  {
                    id: `${id}-desc`,
                    className: "campo",
                    style: { width: "100%", boxSizing: "border-box", minHeight: 110, resize: "vertical", fontFamily: "inherit" },
                    value: descripcion,
                    maxLength: 1e3,
                    onChange: (e) => setDescripcion(e.target.value),
                    placeholder: tipo === "suggestion" ? "Qu\xE9 te gustar\xEDa y para qu\xE9 lo usar\xEDas" : "Qu\xE9 hiciste, qu\xE9 esperabas y qu\xE9 pas\xF3"
                  }
                ),
                /* @__PURE__ */ jsxs5("p", { style: ayuda, children: [
                  descripcion.length,
                  "/1000"
                ] })
              ] }),
              /* @__PURE__ */ jsxs5("div", { style: { marginBottom: 12 }, children: [
                /* @__PURE__ */ jsx5("span", { style: etiqueta, children: "Captura (opcional)" }),
                vista ? /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "center", gap: "var(--esp-2, 8px)" }, children: [
                  /* @__PURE__ */ jsx5("img", { src: vista, alt: "Captura adjunta", style: { width: 64, height: 48, objectFit: "cover", borderRadius: 6, border: "1px solid var(--nc-line)" } }),
                  /* @__PURE__ */ jsx5("span", { style: { fontSize: 13, flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: imagen?.name }),
                  /* @__PURE__ */ jsx5(
                    "button",
                    {
                      type: "button",
                      className: "boton boton-fantasma boton-compacto",
                      onClick: () => {
                        setImagen(null);
                        setVista(null);
                      },
                      children: "Quitar"
                    }
                  )
                ] }) : /* @__PURE__ */ jsx5("button", { type: "button", className: "boton boton-secundario boton-compacto", onClick: () => archivoRef.current?.click(), children: "Adjuntar imagen" }),
                /* @__PURE__ */ jsx5("input", { ref: archivoRef, type: "file", accept: FORMATOS.join(","), hidden: true, onChange: elegirImagen }),
                /* @__PURE__ */ jsx5("p", { style: ayuda, children: "JPG, PNG o WebP, hasta 5 MB." })
              ] }),
              pedirEmail ? /* @__PURE__ */ jsxs5("div", { style: { marginBottom: 12 }, children: [
                /* @__PURE__ */ jsx5("label", { htmlFor: `${id}-email`, style: etiqueta, children: "Correo para responderte (opcional)" }),
                /* @__PURE__ */ jsx5("input", { id: `${id}-email`, type: "email", className: "campo", style: { width: "100%", boxSizing: "border-box" }, value: email, onChange: (e) => setEmail(e.target.value), placeholder: "tu@correo.com" })
              ] }) : null,
              error ? /* @__PURE__ */ jsx5("p", { role: "alert", style: { fontSize: 13, margin: "0 0 var(--esp-3, 12px)", padding: "var(--esp-2, 8px) var(--esp-3, 12px)", borderRadius: "var(--radio-control, 8px)", color: "var(--bling-danger)", background: "var(--bling-danger-bg)", border: "1px solid var(--bling-danger-border)" }, children: error }) : null,
              /* @__PURE__ */ jsx5("p", { style: { ...ayuda, marginBottom: "var(--esp-4, 16px)" }, children: "Mandamos tambi\xE9n la p\xE1gina, el navegador y el tema que us\xE1s, para poder reproducirlo." }),
              /* @__PURE__ */ jsxs5("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
                /* @__PURE__ */ jsx5("button", { type: "button", className: "boton boton-secundario", onClick: cerrar, disabled: enviando, children: "Cancelar" }),
                /* @__PURE__ */ jsxs5("button", { type: "submit", className: "boton boton-primario", disabled: !listo, children: [
                  enviando ? /* @__PURE__ */ jsx5(Cargador, { variante: "anillo", tam: "sm", etiqueta: "Enviando" }) : null,
                  enviando ? "Enviando\u2026" : "Enviar"
                ] })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
export {
  APPS_CON_ICONO,
  ARTE_POR_APP,
  Afiliacion,
  Arte,
  ArteDetalle,
  BarraSegmentada,
  Buscador,
  Cargador,
  FotoPerfil,
  GraficoBarras,
  GraficoLineas,
  IconoApp,
  Identidad,
  InsigniaVerificado,
  Logo,
  NombreVerificado,
  PaletaComandos,
  PantallaDeCarga,
  ROTULOS_ARTE,
  ReportarProblema,
  Select,
  Sparkline,
  TIPOS_ARTE,
  Tabla,
  TarjetaIndicador,
  TirasApps,
  colorSerie,
  crearClienteReportes,
  formatoNumero,
  metaDelEntorno,
  usarAtajo
};
