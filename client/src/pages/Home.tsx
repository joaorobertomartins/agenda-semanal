import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, AlertCircle } from "lucide-react";

interface AgendaEvent {
  date: string;
  dayName: string;
  events: {
    time: string;
    title: string;
    location?: string;
    description?: string;
    type?: 'course' | 'flight' | 'meeting' | 'event' | 'accommodation';
  }[];
}

const agendaData: AgendaEvent[] = [
  {
    date: "26 de Outubro",
    dayName: "Sábado",
    events: [
      {
        time: "08:00 - 17:00",
        title: "Curso de Veículos Eletrificados SENAI Ipiranga (Dia final)",
        location: "SENAI Ipiranga, Rua Moreira de Godói, 226, Ipiranga-SP",
        type: "course"
      }
    ]
  },
  {
    date: "27 de Outubro",
    dayName: "Domingo",
    events: [
      {
        time: "08:00 - 17:00",
        title: "Curso de Veículos Eletrificados SENAI Ipiranga",
        location: "SENAI Ipiranga, Rua Moreira de Godói, 226, Ipiranga-SP",
        type: "course"
      }
    ]
  },
  {
    date: "28 de Outubro",
    dayName: "Segunda-feira",
    events: [
      {
        time: "08:00 - 17:00",
        title: "Curso de Veículos Eletrificados SENAI Ipiranga",
        location: "SENAI Ipiranga, Rua Moreira de Godói, 226, Ipiranga-SP",
        type: "course"
      }
    ]
  },
  {
    date: "29 de Outubro",
    dayName: "Terça-feira",
    events: [
      {
        time: "01:00 - 03:00",
        title: "STJ Prompt Engineering Showdown, Powered by CodeSignal",
        location: "Online",
        type: "event"
      },
      {
        time: "08:00 - 17:00",
        title: "Curso de Veículos Eletrificados SENAI Ipiranga",
        location: "SENAI Ipiranga, Rua Moreira de Godói, 226, Ipiranga-SP",
        type: "course"
      },
      {
        time: "11:00 - 12:00",
        title: "Pílula de Conhecimento: Governança unificada para maximizar o valor dos dados (Microsoft Purview)",
        location: "Online",
        type: "meeting"
      },
      {
        time: "11:00 - 12:00",
        title: "Conversa novos negócios de IA",
        location: "Online",
        type: "meeting"
      }
    ]
  },
  {
    date: "30 de Outubro",
    dayName: "Quarta-feira",
    events: [
      {
        time: "08:00 - 17:00",
        title: "Curso de Veículos Eletrificados SENAI Ipiranga (Dia final)",
        location: "SENAI Ipiranga, Rua Moreira de Godói, 226, Ipiranga-SP",
        type: "course"
      }
    ]
  },
  {
    date: "31 de Outubro",
    dayName: "Quinta-feira",
    events: [
      {
        time: "14:25 - 17:35",
        title: "Voo LATAM 3976 - São Paulo (CGH) para Recife (REC)",
        location: "Aeroporto Congonhas/SP → Aeroporto Recife",
        type: "flight"
      }
    ]
  },
  {
    date: "1 de Novembro",
    dayName: "Sexta-feira",
    events: [
      {
        time: "Até 12:00",
        title: "Check-out: Hospedagem Hotel Estanplaza Berrini",
        location: "Hotel Estanplaza Berrini, São Paulo/SP",
        type: "accommodation"
      }
    ]
  }
];

function getTypeColor(type?: string) {
  switch (type) {
    case 'course':
      return 'bg-blue-100 text-blue-800 border-blue-300';
    case 'flight':
      return 'bg-purple-100 text-purple-800 border-purple-300';
    case 'meeting':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'event':
      return 'bg-orange-100 text-orange-800 border-orange-300';
    case 'accommodation':
      return 'bg-pink-100 text-pink-800 border-pink-300';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300';
  }
}

function getTypeLabel(type?: string) {
  switch (type) {
    case 'course':
      return 'Curso';
    case 'flight':
      return 'Voo';
    case 'meeting':
      return 'Reunião';
    case 'event':
      return 'Evento';
    case 'accommodation':
      return 'Hospedagem';
    default:
      return 'Evento';
  }
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-900">Sua Agenda Semanal</h1>
          </div>
          <p className="text-slate-600">26 de Outubro a 1 de Novembro de 2025</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Important Notes */}
        <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-lg flex gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-900">
            <p className="font-semibold mb-1">Observações Importantes</p>
            <ul className="space-y-1 text-xs">
              <li>• <strong>Terça-feira (29/10):</strong> Há sobreposição de eventos das 11:00 às 12:00</li>
              <li>• <strong>Viagem:</strong> Voo para Recife na quinta-feira (31/10) às 14:25</li>
              <li>• <strong>Hospedagem:</strong> Check-out do hotel até 12:00 na sexta-feira (01/11)</li>
            </ul>
          </div>
        </div>

        {/* Agenda Grid */}
        <div className="grid gap-6">
          {agendaData.map((day, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl text-slate-900">{day.dayName}</CardTitle>
                    <CardDescription className="text-base text-slate-600">{day.date}</CardDescription>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-sm">
                      {day.events.length} {day.events.length === 1 ? 'evento' : 'eventos'}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {day.events.map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className="flex gap-4 pb-4 last:pb-0 last:border-b-0 border-b border-slate-100 last:border-0"
                    >
                      <div className="flex-shrink-0 pt-1">
                        <Badge className={`${getTypeColor(event.type)} border`}>
                          {getTypeLabel(event.type)}
                        </Badge>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-start gap-2 mb-2">
                          <Clock className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                          <span className="font-semibold text-slate-900">{event.time}</span>
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-2">{event.title}</h3>
                        {event.location && (
                          <div className="flex items-start gap-2 text-slate-600 text-sm">
                            <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span>{event.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-slate-600">
          <p>Agenda sincronizada com Google Calendar • Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
        </div>
      </footer>
    </div>
  );
}

