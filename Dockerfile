FROM nginx:1.27-alpine

COPY index.html style.css style-v2.css style-v3.css collect.html collect.css tests.html tests.js extra-tests.js extra-command-tests.js integration.html integration.js README.md /usr/share/nginx/html/
COPY src/ /usr/share/nginx/html/src/
COPY docs/ /usr/share/nginx/html/docs/
