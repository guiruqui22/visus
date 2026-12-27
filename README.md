# Visus — Comunicação além das mãos

**Visus** é um protótipo de comunicação assistiva desenvolvido em Manaus, AM. O objetivo é permitir que pessoas com limitações motoras componham mensagens e se expressem usando o olhar, com uma câmera comum e processamento local.

## Conheça o projeto

- Seleção de letras e frases por direções do olhar, sem exigir movimento da cabeça ou das mãos durante a digitação.
- Síntese de voz em português brasileiro (Cadu), local após a preparação.
- Frases e nomes personalizados pela família.
- Tempo de seleção ajustável de 0,5 a 3 s e limpeza da mensagem com confirmação.
- Câmera do computador ou, opcionalmente, câmera Android via USB (ADB do sistema).

## Downloads — Windows beta 0.5.1 e Linux beta 0.5

Consulte a [release Windows beta 0.5.1](https://github.com/guiruqui22/visus/releases/tag/v0.5.1-beta) ou a [release Linux beta 0.5](https://github.com/guiruqui22/visus/releases/tag/v0.5.0-beta) para instruções e arquivos oficiais.

| Sistema | Arquivo | Requisitos |
|---|---|---|
| Windows x64 | Visus-Windows-x64-v0.5.1-beta.zip | Windows 10/11, navegador moderno; runtime Visual C++ pode ser necessário (incluído). |
| Linux x86_64 | Visus-Linux-x86_64-beta-0.5.tar.gz | glibc ≥ 2.28, navegador moderno, ambiente gráfico e paplay/aplay para voz. |

**Windows:** extraia o ZIP completo e abra `Visus.exe`. **Linux:** extraia o TAR.GZ e abra o `Visus.sh` ou `Demonstracao.sh` para experimentar sem câmera. Veja o manual incluído. A câmera de celular por USB exige ADB à parte.

## Estado e privacidade

Software experimental em desenvolvimento. A demonstração Linux, persistência de configurações e voz offline passaram nos testes de software; as correções de webcam, calibração e voz Cadu foram testadas em Windows real, segundo relato do testador. A versão completa ainda requer validação em mais dispositivos. A precisão de rastreamento depende da câmera, iluminação, posicionamento e das características de cada usuário. Não é dispositivo médico nem solução clinicamente validada. Não use como único meio de comunicação em situações críticas.

As imagens da câmera são processadas localmente; frases e configurações ficam no dispositivo. As capturas da página são demonstrações com dados fictícios.

Este repositório distribui a página e os pacotes beta. As dependências e modelos incluídos têm seus próprios avisos de licença nos pacotes. Nenhuma licença adicional para o código próprio está sendo declarada aqui.
