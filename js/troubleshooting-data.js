// Truckshop Hilfecenter - Komplette All-in-One Datenbank
// Allgemeine, fahrzeugunabhängige Basis-Inhalte für US Wohntrailer

const troubleshootingData = {
    handbook: {
        id: 'handbook',
        title: 'Handbuch & Einführung',
        icon: 'fas fa-book-open',
        color: '#2563eb',
        description: 'Erste Schritte, Systeme verstehen und sicher bedienen',
        
        tree: {
            id: 'handbook_start',
            question: 'Womit möchten Sie beginnen?',
            type: 'single-choice',
            options: [
                {
                    id: 'first_steps',
                    text: 'Erste Schritte mit meinem neuen Trailer',
                    next: 'handbook_first_steps'
                },
                {
                    id: 'systems_overview',
                    text: 'Systeme verstehen (Strom, Wasser, Gas)',
                    next: 'handbook_systems'
                },
                {
                    id: 'safety_checks',
                    text: 'Sicherheitschecks vor der Abfahrt',
                    next: 'handbook_safety'
                },
                {
                    id: 'daily_operation',
                    text: 'Tägliche Bedienung & Komfort',
                    next: 'handbook_operation'
                },
                {
                    id: 'checklists',
                    text: 'Nützliche Checklisten',
                    next: 'handbook_checklists'
                }
            ]
        },
        
        steps: {
            handbook_first_steps: {
                id: 'handbook_first_steps',
                question: 'Erste Schritte mit Ihrem Wohntrailer',
                type: 'step-by-step',
                instructions: [
                    'Nehmen Sie sich Zeit für diese wichtigen Grundlagen',
                    'Jeder Schritt erhöht Ihre Sicherheit und den Komfort'
                ],
                steps: [
                    {
                        title: 'Fahrzeugpapiere & Versicherung prüfen',
                        content: 'Stellen Sie sicher, dass alle Dokumente vollständig und gültig sind'
                    },
                    {
                        title: 'Beladung & Gewichtsverteilung verstehen',
                        content: 'Lernen Sie die zulässigen Gewichte und richtige Verteilung kennen',
                        warning: 'Überladung kann gefährlich werden!'
                    },
                    {
                        title: 'Grundausstattung komplettieren',
                        content: 'Sicherheitsausrüstung, Werkzeug und Notfall-Kit zusammenstellen'
                    },
                    {
                        title: 'Fahrzeughandbuch studieren',
                        content: 'Ihr spezifisches Handbuch enthält wichtige Details zu Ihrem Modell'
                    }
                ],
                next: 'solution_first_steps_complete'
            },

            handbook_systems: {
                id: 'handbook_systems',
                question: 'Welches System möchten Sie verstehen?',
                type: 'single-choice',
                options: [
                    {
                        id: 'electrical_basics',
                        text: '12V und 230V Stromsysteme',
                        next: 'handbook_electrical_system'
                    },
                    {
                        id: 'water_basics',
                        text: 'Wasser- und Abwassersystem',
                        next: 'handbook_water_system'
                    },
                    {
                        id: 'gas_basics',
                        text: 'Gassystem und Sicherheit',
                        next: 'handbook_gas_system'
                    },
                    {
                        id: 'heating_cooling',
                        text: 'Heizung und Klimaanlage',
                        next: 'handbook_climate_system'
                    }
                ]
            },

            handbook_electrical_system: {
                id: 'handbook_electrical_system',
                question: 'Grundlagen des Stromsystems',
                type: 'step-by-step',
                instructions: [
                    'Verstehen Sie die zwei Hauptstromkreise in Ihrem Trailer'
                ],
                steps: [
                    {
                        title: '12V System (Bordbatterie)',
                        content: 'Versorgt Beleuchtung, Wasserpumpe, Lüfter und kleinere Geräte. Lädt während der Fahrt oder über Solaranlage'
                    },
                    {
                        title: '230V System (Wechselrichter/Landstrom)',
                        content: 'Für größere Geräte wie Mikrowelle, Steckdosen. Über Campingplatz oder Wechselrichter'
                    },
                    {
                        title: 'Batterietypen verstehen',
                        content: 'AGM, Gel oder Lithium - jeder Typ hat andere Anforderungen an Ladung und Pflege'
                    },
                    {
                        title: 'Sicherungen und Schalter',
                        content: 'Lernen Sie die Verteilerkästen kennen und wo welche Sicherung sitzt'
                    }
                ],
                next: 'solution_electrical_understood'
            },

            handbook_safety: {
                id: 'handbook_safety',
                question: 'Sicherheitscheck vor der Abfahrt',
                type: 'checklist',
                instructions: [
                    'Diese Checks sollten Sie vor jeder Fahrt durchführen',
                    'Sicherheit geht vor - nehmen Sie sich die Zeit!'
                ],
                items: [
                    {
                        id: 'coupling_check',
                        text: 'Kupplung richtig eingerastet und Sicherheitskette befestigt',
                        critical: true
                    },
                    {
                        id: 'lights_check',
                        text: 'Alle Lichter funktionieren (Blinker, Bremslicht, Rücklicht)',
                        critical: true
                    },
                    {
                        id: 'tire_pressure',
                        text: 'Reifendruck und Profiltiefe in Ordnung',
                        critical: true
                    },
                    {
                        id: 'load_secured',
                        text: 'Ladung gesichert, nichts kann verrutschen',
                        critical: true
                    },
                    {
                        id: 'stabilizers_up',
                        text: 'Stützräder und Stabilisatoren hochgekurbelt',
                        critical: true
                    },
                    {
                        id: 'windows_closed',
                        text: 'Fenster und Dachluken geschlossen',
                        warning: 'Offene Luken können bei Fahrt beschädigt werden'
                    },
                    {
                        id: 'gas_off',
                        text: 'Gashauptventil geschlossen',
                        critical: true,
                        warning: 'Niemals mit offenem Gasventil fahren!'
                    }
                ],
                next: 'solution_safety_complete'
            }
        },

        solutions: {
            solution_first_steps_complete: {
                id: 'solution_first_steps_complete',
                type: 'info',
                title: 'Grundlagen erfolgreich erlernt!',
                severity: 'success',
                message: 'Sie haben die wichtigsten Grundlagen Ihres Trailers kennengelernt.',
                nextSteps: [
                    'Machen Sie eine erste kurze Testfahrt in vertrauter Umgebung',
                    'Üben Sie das Rangieren auf einem leeren Parkplatz',
                    'Lesen Sie Ihr spezifisches Fahrzeughandbuch',
                    'Bei Fragen kontaktieren Sie unseren Service'
                ],
                contacts: [
                    {
                        name: 'Truckshop Service-Hotline',
                        phone: '+49 (0) 123 456789',
                        hours: 'Mo-Fr: 8-18 Uhr, Sa: 9-14 Uhr'
                    }
                ]
            },

            solution_electrical_understood: {
                id: 'solution_electrical_understood',
                type: 'info',
                title: 'Stromsystem verstanden!',
                severity: 'info',
                message: 'Sie kennen jetzt die Grundlagen Ihres Stromsystems.',
                nextSteps: [
                    'Schauen Sie in Ihr Fahrzeughandbuch für spezifische Details',
                    'Machen Sie sich mit den Schaltern vertraut',
                    'Lernen Sie, den Batteriezustand zu prüfen',
                    'Bei technischen Problemen nutzen Sie unsere Problemlösung'
                ]
            }
        }
    },

    maintenance: {
        id: 'maintenance',
        title: 'Wartung & Pflege',
        icon: 'fas fa-tools',
        color: '#059669',
        description: 'Regelmäßige Wartung für Langlebigkeit und Zuverlässigkeit',

        tree: {
            id: 'maintenance_start',
            question: 'Welche Art von Wartung benötigen Sie?',
            type: 'single-choice',
            options: [
                {
                    id: 'regular_maintenance',
                    text: 'Regelmäßige Wartungsarbeiten',
                    next: 'maintenance_regular'
                },
                {
                    id: 'seasonal_maintenance',
                    text: 'Saisonale Wartung (Frühjahr/Herbst)',
                    next: 'maintenance_seasonal'
                },
                {
                    id: 'cleaning_care',
                    text: 'Reinigung & Pflege',
                    next: 'maintenance_cleaning'
                },
                {
                    id: 'winter_storage',
                    text: 'Winterfestmachung & Einlagerung',
                    next: 'maintenance_winter'
                },
                {
                    id: 'maintenance_schedule',
                    text: 'Wartungsplan & Checklisten',
                    next: 'maintenance_schedule'
                }
            ]
        },

        steps: {
            maintenance_regular: {
                id: 'maintenance_regular',
                question: 'Regelmäßige Wartungsarbeiten',
                type: 'checklist',
                instructions: [
                    'Diese Arbeiten sollten regelmäßig durchgeführt werden',
                    'Häufigkeit abhängig von Nutzung - siehe Handbuch'
                ],
                items: [
                    {
                        id: 'tire_inspection',
                        text: 'Reifen auf Verschleiß und Beschädigungen prüfen',
                        info: 'Alle 3 Monate oder vor längeren Fahrten'
                    },
                    {
                        id: 'battery_maintenance',
                        text: 'Batterie prüfen und Pole reinigen',
                        info: 'Monatlich bei regelmäßiger Nutzung'
                    },
                    {
                        id: 'water_system_flush',
                        text: 'Wassersystem spülen und desinfizieren',
                        info: 'Alle 3-6 Monate je nach Nutzung'
                    },
                    {
                        id: 'gas_system_check',
                        text: 'Gasanlage auf Dichtheit prüfen lassen',
                        warning: 'Jährlich durch Fachbetrieb - gesetzlich vorgeschrieben!',
                        critical: true
                    },
                    {
                        id: 'seals_inspection',
                        text: 'Dichtungen an Fenstern und Türen kontrollieren',
                        info: 'Vor und nach der Saison'
                    },
                    {
                        id: 'brakes_check',
                        text: 'Bremsen prüfen lassen',
                        info: 'Jährlich oder bei Auffälligkeiten'
                    }
                ],
                next: 'solution_maintenance_plan'
            },

            maintenance_seasonal: {
                id: 'maintenance_seasonal',
                question: 'Welche Saison steht bevor?',
                type: 'single-choice',
                options: [
                    {
                        id: 'spring_prep',
                        text: 'Frühjahrs-Inbetriebnahme',
                        next: 'maintenance_spring'
                    },
                    {
                        id: 'autumn_prep',
                        text: 'Herbst-Vorbereitung',
                        next: 'maintenance_autumn'
                    }
                ]
            },

            maintenance_spring: {
                id: 'maintenance_spring',
                question: 'Frühjahrs-Inbetriebnahme nach dem Winter',
                type: 'checklist',
                instructions: [
                    'Bereiten Sie Ihren Trailer nach der Winterpause vor',
                    'Nehmen Sie sich Zeit für alle Punkte'
                ],
                items: [
                    {
                        id: 'general_inspection',
                        text: 'Äußere Inspektion auf Winterschäden',
                        critical: true
                    },
                    {
                        id: 'water_system_activate',
                        text: 'Wassersystem entlüften und befüllen',
                        warning: 'Nur frostfreies Wasser verwenden'
                    },
                    {
                        id: 'battery_charge',
                        text: 'Batterie vollständig laden und prüfen',
                        info: 'Bei Bedarf destilliertes Wasser nachfüllen'
                    },
                    {
                        id: 'gas_system_test',
                        text: 'Gasanlage auf Funktion testen',
                        warning: 'Bei Problemen sofort Fachmann kontaktieren'
                    },
                    {
                        id: 'appliances_test',
                        text: 'Alle Geräte auf Funktion prüfen',
                        info: 'Kühlschrank, Heizung, Wasserpumpe etc.'
                    },
                    {
                        id: 'tire_pressure_spring',
                        text: 'Reifendruck nach Winterlagerung anpassen',
                        critical: true
                    }
                ],
                next: 'solution_spring_ready'
            },

            maintenance_winter: {
                id: 'maintenance_winter',
                question: 'Winterfestmachung - Schritt für Schritt',
                type: 'step-by-step',
                instructions: [
                    'Schützen Sie Ihren Trailer vor Frostschäden',
                    'Gründliche Vorbereitung verhindert teure Reparaturen'
                ],
                steps: [
                    {
                        title: 'Wassersystem komplett entleeren',
                        content: 'Alle Wasserleitungen, Tanks und Boiler vollständig entleeren und trocknen',
                        warning: 'Auch kleinste Wasserreste können zu Frostschäden führen'
                    },
                    {
                        title: 'Frostschutzmittel einfüllen',
                        content: 'Spezielle Frostschutzmittel in Leitungen und Fallen einfüllen',
                        info: 'Nur für Wohnmobile geeignete Mittel verwenden'
                    },
                    {
                        title: 'Batterie ausbauen oder laden',
                        content: 'Batterie entweder ausbauen und frostfrei lagern oder regelmäßig laden',
                        info: 'Tiefentladung unbedingt vermeiden'
                    },
                    {
                        title: 'Gasflaschen leeren und ausbauen',
                        content: 'Alle Gasflaschen entfernen und fachgerecht lagern'
                    },
                    {
                        title: 'Trailer abdecken oder einlagern',
                        content: 'UV-Schutz und Witterungsschutz für Lack und Dichtungen'
                    }
                ],
                next: 'solution_winter_prepared'
            }
        },

        solutions: {
            solution_maintenance_plan: {
                id: 'solution_maintenance_plan',
                type: 'info',
                title: 'Wartungsplan erstellt',
                severity: 'success',
                message: 'Regelmäßige Wartung verlängert die Lebensdauer erheblich.',
                nextSteps: [
                    'Erstellen Sie einen persönlichen Wartungskalender',
                    'Dokumentieren Sie alle durchgeführten Arbeiten',
                    'Bei technischen Arbeiten qualifizierten Service beauftragen',
                    'Garantiebestimmungen beachten'
                ]
            }
        }
    },

    troubleshooting: {
        id: 'troubleshooting',
        title: 'Problemlösung & Reparaturen',
        icon: 'fas fa-wrench',
        color: '#dc2626',
        description: 'Schnelle Hilfe wenn etwas nicht funktioniert',

        tree: {
            id: 'trouble_start',
            question: 'In welchem Bereich liegt das Problem?',
            type: 'single-choice',
            options: [
                {
                    id: 'electrical_problem',
                    text: 'Strom & Elektrik',
                    next: 'trouble_electrical'
                },
                {
                    id: 'water_problem',
                    text: 'Wasser & Sanitär',
                    next: 'trouble_water'
                },
                {
                    id: 'gas_heating_problem',
                    text: 'Gas & Heizung',
                    next: 'trouble_gas'
                },
                {
                    id: 'mechanical_problem',
                    text: 'Fahrwerk & Mechanik',
                    next: 'trouble_mechanical'
                },
                {
                    id: 'appliance_problem',
                    text: 'Geräte & Ausstattung',
                    next: 'trouble_appliances'
                }
            ]
        },

        steps: {
            trouble_electrical: {
                id: 'trouble_electrical',
                question: 'Welches elektrische Problem haben Sie?',
                type: 'single-choice',
                options: [
                    {
                        id: 'no_power_at_all',
                        text: 'Komplett kein Strom',
                        next: 'electrical_no_power'
                    },
                    {
                        id: 'battery_empty_fast',
                        text: 'Batterie wird schnell leer',
                        next: 'electrical_battery_drain'
                    },
                    {
                        id: 'fuse_keeps_blowing',
                        text: 'Sicherungen fallen ständig raus',
                        next: 'electrical_fuse_problem'
                    },
                    {
                        id: 'lights_not_working',
                        text: 'Beleuchtung funktioniert nicht',
                        next: 'electrical_lights'
                    }
                ]
            },

            electrical_no_power: {
                id: 'electrical_no_power',
                question: 'Grundlegende Stromversorgung prüfen',
                type: 'checklist',
                severity: 'warning',
                instructions: [
                    'Prüfen Sie systematisch alle Stromquellen',
                    'Beginnen Sie mit den einfachsten Ursachen'
                ],
                items: [
                    {
                        id: 'main_switch_on',
                        text: 'Hauptschalter ist eingeschaltet',
                        critical: true
                    },
                    {
                        id: 'battery_connected',
                        text: 'Batterie ist angeschlossen und geladen',
                        critical: true,
                        info: 'Spannung sollte über 12V liegen'
                    },
                    {
                        id: 'shore_power_connected',
                        text: 'Landstrom richtig angeschlossen (falls verfügbar)',
                        info: 'Stecker fest in Steckdose und am Trailer'
                    },
                    {
                        id: 'main_fuses_ok',
                        text: 'Hauptsicherungen sind nicht ausgelöst',
                        warning: 'Nur bei ausgeschaltetem Strom prüfen'
                    }
                ],
                next: 'solution_electrical_basic_check'
            },

            trouble_water: {
                id: 'trouble_water',
                question: 'Welches Wasserproblem haben Sie?',
                type: 'single-choice',
                options: [
                    {
                        id: 'no_water_flow',
                        text: 'Kein Wasser aus den Hähnen',
                        next: 'water_no_flow'
                    },
                    {
                        id: 'low_water_pressure',
                        text: 'Sehr niedriger Wasserdruck',
                        next: 'water_low_pressure'
                    },
                    {
                        id: 'pump_running_constantly',
                        text: 'Wasserpumpe läuft ständig',
                        next: 'water_pump_constant'
                    },
                    {
                        id: 'toilet_not_flushing',
                        text: 'Toilette spült nicht richtig',
                        next: 'water_toilet_problem'
                    }
                ]
            },

            water_no_flow: {
                id: 'water_no_flow',
                question: 'Wasserversorgung Grundcheck',
                type: 'checklist',
                instructions: [
                    'Prüfen Sie die Wasserversorgung Schritt für Schritt'
                ],
                items: [
                    {
                        id: 'water_tank_full',
                        text: 'Wassertank ist gefüllt (mindestens 1/4)',
                        critical: true
                    },
                    {
                        id: 'pump_switch_on',
                        text: 'Wasserpumpen-Schalter ist eingeschaltet',
                        critical: true
                    },
                    {
                        id: 'pump_fuse_ok',
                        text: 'Sicherung der Wasserpumpe ist intakt',
                        critical: true
                    },
                    {
                        id: 'pump_primed',
                        text: 'Wasserpumpe wurde entlüftet',
                        info: 'Hähne öffnen und Pumpe laufen lassen'
                    }
                ],
                next: 'solution_water_basic_check'
            }
        },

        solutions: {
            solution_electrical_basic_check: {
                id: 'solution_electrical_basic_check',
                type: 'step-by-step',
                title: 'Stromversorgung wiederherstellen',
                severity: 'info',
                steps: [
                    {
                        title: 'Batteriespannung messen',
                        content: 'Verwenden Sie ein Multimeter - unter 12V ist die Batterie zu schwach'
                    },
                    {
                        title: 'Batterie laden',
                        content: 'Schließen Sie Landstrom an oder fahren Sie eine Weile um zu laden'
                    },
                    {
                        title: 'Sicherungen einzeln prüfen',
                        content: 'Schauen Sie in den Sicherungskasten und tauschen defekte Sicherungen'
                    }
                ],
                nextSteps: [
                    'Bei wiederholten Problemen Service kontaktieren',
                    'Batteriezustand professionell prüfen lassen'
                ],
                contacts: [
                    {
                        name: 'Truckshop Service',
                        phone: '+49 (0) 123 456789',
                        hours: 'Mo-Fr: 8-18 Uhr'
                    }
                ]
            }
        }
    },

    travel: {
        id: 'travel',
        title: 'Reise & Unterwegs',
        icon: 'fas fa-route',
        color: '#7c3aed',
        description: 'Tipps für entspanntes Reisen und Camping',

        tree: {
            id: 'travel_start',
            question: 'Womit können wir Ihnen helfen?',
            type: 'single-choice',
            options: [
                {
                    id: 'campsite_setup',
                    text: 'Aufbau am Campingplatz',
                    next: 'travel_setup'
                },
                {
                    id: 'driving_tips',
                    text: 'Fahren mit Anhänger',
                    next: 'travel_driving'
                },
                {
                    id: 'comfort_optimization',
                    text: 'Komfort optimieren',
                    next: 'travel_comfort'
                },
                {
                    id: 'packing_tips',
                    text: 'Richtig packen und beladen',
                    next: 'travel_packing'
                }
            ]
        },

        steps: {
            travel_setup: {
                id: 'travel_setup',
                question: 'Aufbau am Campingplatz - Schritt für Schritt',
                type: 'step-by-step',
                instructions: [
                    'So richten Sie Ihren Platz optimal ein'
                ],
                steps: [
                    {
                        title: 'Stellplatz begutachten',
                        content: 'Prüfen Sie den Untergrund und die Neigung bevor Sie rangieren'
                    },
                    {
                        title: 'Trailer abstellen und nivellieren',
                        content: 'Stützrad und Stabilisatoren ausfahren, Wasserwaage verwenden'
                    },
                    {
                        title: 'Strom und Wasser anschließen',
                        content: 'Landstrom zuerst am Platz, dann am Trailer anschließen'
                    },
                    {
                        title: 'Vorzelt oder Markise aufbauen',
                        content: 'Bei Wind besonders auf sichere Befestigung achten'
                    }
                ],
                next: 'solution_setup_complete'
            },

            travel_driving: {
                id: 'travel_driving',
                question: 'Fahrtipps für Anhänger',
                type: 'checklist',
                instructions: [
                    'Diese Tipps helfen Ihnen beim sicheren Fahren'
                ],
                items: [
                    {
                        id: 'speed_limit',
                        text: 'Geschwindigkeitsbegrenzungen beachten (meist 80 km/h)',
                        critical: true
                    },
                    {
                        id: 'longer_braking',
                        text: 'Längeren Bremsweg einkalkulieren',
                        critical: true
                    },
                    {
                        id: 'mirror_adjustment',
                        text: 'Spiegel richtig einstellen für toten Winkel',
                        info: 'Zusatzspiegel können hilfreich sein'
                    },
                    {
                        id: 'curve_speed',
                        text: 'In Kurven langsamer fahren (Schlingergefahr)',
                        warning: 'Besonders bei Seitenwind vorsichtig sein'
                    },
                    {
                        id: 'overtaking',
                        text: 'Überholmanöver sorgfältig planen',
                        info: 'Mehr Zeit und Strecke benötigt'
                    }
                ],
                next: 'solution_driving_safe'
            }
        },

        solutions: {
            solution_setup_complete: {
                id: 'solution_setup_complete',
                type: 'info',
                title: 'Campingplatz perfekt eingerichtet!',
                severity: 'success',
                message: 'Ihr Trailer steht sicher und komfortabel.',
                nextSteps: [
                    'Alle Funktionen testen (Strom, Wasser, Gas)',
                    'Bei Problemen Platzwart informieren',
                    'Wetter im Auge behalten für Sturmwarnungen'
                ]
            }
        }
    },

    seasonal: {
        id: 'seasonal',
        title: 'Saisonales',
        icon: 'fas fa-calendar-alt',
        color: '#ea580c',
        description: 'Saisonale Tipps und jahreszeitliche Wartung',

        tree: {
            id: 'seasonal_start',
            question: 'Welche Jahreszeit steht bevor?',
            type: 'single-choice',
            options: [
                {
                    id: 'spring_activation',
                    text: 'Frühjahr - Inbetriebnahme',
                    next: 'seasonal_spring'
                },
                {
                    id: 'summer_tips',
                    text: 'Sommer - Hitze & Komfort',
                    next: 'seasonal_summer'
                },
                {
                    id: 'autumn_preparation',
                    text: 'Herbst - Saisonende vorbereiten',
                    next: 'seasonal_autumn'
                },
                {
                    id: 'winter_storage',
                    text: 'Winter - Einlagerung & Schutz',
                    next: 'seasonal_winter'
                }
            ]
        },

        steps: {
            seasonal_summer: {
                id: 'seasonal_summer',
                question: 'Sommer-Tipps für heße Tage',
                type: 'checklist',
                instructions: [
                    'So bleiben Sie auch bei Hitze komfortabel'
                ],
                items: [
                    {
                        id: 'shade_parking',
                        text: 'Stellplatz im Schatten wählen',
                        info: 'Reduziert Aufheizung erheblich'
                    },
                    {
                        id: 'ventilation_optimize',
                        text: 'Querlüftung durch geöffnete Fenster',
                        info: 'Dachluken für warme Luft, Fenster für kühle Luft'
                    },
                    {
                        id: 'awning_use',
                        text: 'Markise ausfahren für zusätzlichen Schatten',
                        warning: 'Bei Wind rechtzeitig einfahren'
                    },
                    {
                        id: 'refrigerator_efficiency',
                        text: 'Kühlschrank nicht überlasten',
                        info: 'Bei Hitze braucht er mehr Energie'
                    },
                    {
                        id: 'water_supply',
                        text: 'Ausreichend Trinkwasser mitführen',
                        info: 'Der Verbrauch steigt bei Hitze'
                    }
                ],
                next: 'solution_summer_comfort'
            }
        },

        solutions: {
            solution_summer_comfort: {
                id: 'solution_summer_comfort',
                type: 'info',
                title: 'Perfekt für den Sommer gerüstet!',
                severity: 'success',
                message: 'Mit diesen Tipps überstehen Sie auch heiße Tage komfortabel.',
                nextSteps: [
                    'Zusätzliche Ventilatoren können helfen',
                    'Eiswürfel für Getränke nicht vergessen',
                    'Siesta in der heißesten Zeit einlegen'
                ]
            }
        }
    },

    service: {
        id: 'service',
        title: 'Service & Kontakt',
        icon: 'fas fa-headset',
        color: '#1f2937',
        description: 'Professionelle Hilfe und Kontaktmöglichkeiten',

        tree: {
            id: 'service_start',
            question: 'Wie können wir Ihnen helfen?',
            type: 'single-choice',
            options: [
                {
                    id: 'when_call_service',
                    text: 'Wann sollte ich den Service rufen?',
                    next: 'service_when_to_call'
                },
                {
                    id: 'warranty_info',
                    text: 'Garantie & Gewährleistung',
                    next: 'service_warranty'
                },
                {
                    id: 'spare_parts',
                    text: 'Ersatzteile bestellen',
                    next: 'service_parts'
                },
                {
                    id: 'emergency_contact',
                    text: 'Notfall-Kontakte',
                    next: 'service_emergency'
                }
            ]
        },

        steps: {
            service_when_to_call: {
                id: 'service_when_to_call',
                question: 'Rufen Sie den Service bei diesen Problemen:',
                type: 'checklist',
                severity: 'warning',
                instructions: [
                    'Bei diesen Problemen sollten Sie professionelle Hilfe holen'
                ],
                items: [
                    {
                        id: 'gas_smell',
                        text: 'Gasgeruch im oder am Trailer',
                        critical: true,
                        warning: 'Sofort alle Flammen löschen und Service rufen!'
                    },
                    {
                        id: 'electrical_burning',
                        text: 'Brandgeruch oder Funkenbildung',
                        critical: true,
                        warning: 'Strom sofort abschalten!'
                    },
                    {
                        id: 'structural_damage',
                        text: 'Schäden an Rahmen oder Aufbau',
                        critical: true,
                        info: 'Kann die Verkehrssicherheit betreffen'
                    },
                    {
                        id: 'brake_problems',
                        text: 'Bremsen funktionieren nicht richtig',
                        critical: true,
                        warning: 'Nicht weiterfahren!'
                    },
                    {
                        id: 'repeated_fuse_blowing',
                        text: 'Sicherungen fallen immer wieder raus',
                        warning: 'Kann auf ernste elektrische Probleme hindeuten'
                    }
                ],
                next: 'solution_service_contacts'
            },

            service_emergency: {
                id: 'service_emergency',
                question: 'Notfall-Kontakte nach Dringlichkeit',
                type: 'step-by-step',
                severity: 'danger',
                steps: [
                    {
                        title: 'Lebensgefahr (Gas, Feuer, Unfall)',
                        content: 'Feuerwehr: 112 - Sofort anrufen bei akuter Gefahr!',
                        warning: 'Bei Gasgeruch auch Polizei informieren'
                    },
                    {
                        title: 'Panne oder Defekt unterwegs',
                        content: 'ADAC oder Pannenhilfe: 22 22 22 - Für Abschleppdienst und Soforthilfe'
                    },
                    {
                        title: 'Technische Probleme (nicht akut)',
                        content: 'Truckshop Service-Hotline: +49 (0) 123 456789',
                        info: 'Mo-Fr: 8-18 Uhr, Sa: 9-14 Uhr'
                    },
                    {
                        title: 'Außerhalb Geschäftszeiten',
                        content: 'Notfall-Service: +49 (0) 987 654321',
                        info: 'Nur für dringende Fälle - Gebühren können anfallen'
                    }
                ],
                next: 'solution_emergency_prepared'
            }
        },

        solutions: {
            solution_service_contacts: {
                id: 'solution_service_contacts',
                type: 'emergency',
                title: 'Service-Kontakte',
                severity: 'info',
                message: 'Speichern Sie diese Nummern in Ihrem Handy für den Notfall.',
                contacts: [
                    {
                        name: 'Notfall (Gas/Feuer)',
                        phone: '112',
                        available: '24/7 Rettungsdienste'
                    },
                    {
                        name: 'Truckshop Service',
                        phone: '+49 (0) 123 456789',
                        hours: 'Mo-Fr: 8-18 Uhr, Sa: 9-14 Uhr'
                    },
                    {
                        name: 'Pannenhilfe ADAC',
                        phone: '+49 (0) 22 22 22',
                        available: '24/7 für Mitglieder'
                    }
                ],
                safetyTips: [
                    'Bei Gasgeruch: Nie Flammen oder elektrische Schalter betätigen',
                    'Immer Erste-Hilfe-Set und Feuerlöscher mitführen',
                    'Notfall-Checkliste griffbereit halten'
                ]
            }
        }
    }
};

// Globale Hilfsfunktionen für die Troubleshooting-Engine
const troubleshootingHelpers = {
    getCurrentStep(category, stepId) {
        if (!troubleshootingData[category]) return null;
        return troubleshootingData[category].steps[stepId] || null;
    },
    
    getSolution(category, solutionId) {
        if (!troubleshootingData[category]) return null;
        return troubleshootingData[category].solutions[solutionId] || null;
    },
    
    getCategory(categoryId) {
        return troubleshootingData[categoryId] || null;
    },
    
    getAllCategories() {
        return Object.keys(troubleshootingData).map(key => ({
            id: key,
            ...troubleshootingData[key]
        }));
    }
};

// Export für andere Module
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { troubleshootingData, troubleshootingHelpers };
}
