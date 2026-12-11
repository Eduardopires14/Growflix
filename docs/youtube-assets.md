# Thumbnail

O YouTube tem um URL específico para se recolher as thumbnails dos vídeos:

> https://img.youtube.com/vi/VIDEO_ID/#.jpg

O # pode ser substituído por referências que correspondem as thumbnails que o YouTube gera para o vídeo:

Via número:

> 0 = 480×360 pixeis (Tamanho normal)
> 1 = 120×90 pixeis  (captura 01)
> 2 = 120×90 pixeis  (captura 02)
> 3 = 120×90 pixeis  (captura 03)


Via Qualidade:

> default = 120x90 pixeis    (normal)
> mqdefault = 320x180 pixels (qualidade média)
> hqdefault = 480x360 pixels (qualidade elevada)

Para vídeos HD também temos:

> sddefault = 640x480 pixels       (normal)
> maxresdefault = 1920x1080 pixels (máxima resolução)

## Exemplo
> VIDEO_ID = 1234
> https://img.youtube.com/vi/1234/sddefault.jpg

# Video

O Youtube tem um URL específico para o vídeo embed:

> https://www.youtube.com/embed/VIDEO_ID

Ou

Via ferramenta de compartilhamento do youtube.

## Exemplo
> VIDEO_ID = 1234
> https://www.youtube.com/embed/1234

<iframe width="560" height="315" src="https://www.youtube.com/embed/GWd1Nq7Sofc?si=ihBGj4dQuq_6XrkV" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
