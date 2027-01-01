# rcs-node-hello

Minimal Node.js Hello World service for **RCS E-Transfer**.

## Run
```bash
npm install
npm start
```
Visit `http://localhost:3000/` and `/health`.

## Docker
```bash
docker build -t rcs-node-hello .
docker run --rm -p 3000:3000 rcs-node-hello
```
Independent pilot sample; no corporate credentials or customer configuration.
