# Diagrama de casos de uso — Convite da Emilly

```plantuml
@startuml
left to right direction

actor Visitante
actor "Armazenamento local\n(do navegador)" as Storage
actor YouTube
actor "Google Maps" as Maps

rectangle "Convite de aniversário" {
  usecase "Visualizar perfil\ne informações da festa" as UC01
  usecase "Consultar contagem\nregressiva" as UC02
  usecase "Navegar pelas seções" as UC03
  usecase "Consultar endereço\nno mapa" as UC04
  usecase "Ouvir música" as UC05
  usecase "Confirmar presença" as UC06
  usecase "Consultar confirmações" as UC07
  usecase "Deixar recado" as UC08
  usecase "Consultar recados" as UC09
  usecase "Enviar beijo\nem um recado" as UC10
  usecase "Copiar link\ndo convite" as UC11
  usecase "Consultar comunidades" as UC12
  usecase "Simular entrada\nem comunidade" as UC13
}

Visitante -- UC01
Visitante -- UC02
Visitante -- UC03
Visitante -- UC04
Visitante -- UC05
Visitante -- UC06
Visitante -- UC07
Visitante -- UC08
Visitante -- UC09
Visitante -- UC10
Visitante -- UC11
Visitante -- UC12
Visitante -- UC13

UC04 -- Maps
UC05 -- YouTube
UC06 -- Storage
UC07 -- Storage
UC08 -- Storage
UC09 -- Storage
@enduml
```

O diagrama representa as funcionalidades disponíveis na versão atual. A entrada em comunidades e o envio de beijo são interações simuladas; confirmações e recados são armazenados apenas no navegador utilizado.
