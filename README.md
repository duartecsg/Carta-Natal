# Uma carta a caminho

Uma página de Natal para abrir no telemóvel. A mensagem pode ser alterada em
`index.html`, dentro de `letter-message`. Os restantes textos também podem ser
personalizados nesse ficheiro.

## Partilhar

Publica **apenas esta pasta** num serviço de alojamento de sites estáticos com
HTTPS, por exemplo GitHub Pages ou Netlify, e envia o endereço gerado. Não
publiques a raiz deste repositório, que contém outros ficheiros privados.

A localização necessita de HTTPS (ou de `localhost` em desenvolvimento) e da
autorização da pessoa. O mapa é carregado do OpenStreetMap, que recebe as
coordenadas quando a localização é autorizada; a página não as guarda. A
precisão depende do dispositivo e da autorização concedida. Sem localização,
é apresentado um mapa ilustrativo e a história continua normalmente. O
OpenStreetMap e as fontes externas requerem ligação à Internet; com fontes
indisponíveis são usadas fontes alternativas.

Para experimentar localmente, executa `python -m http.server 8000` nesta pasta e
abre `http://localhost:8000`. Um telemóvel acedido por um endereço HTTP da rede
local normalmente não permite a localização: usa um endereço HTTPS público para
testar essa funcionalidade no telemóvel.
