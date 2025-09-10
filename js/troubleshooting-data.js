// Truckshop Hilfecenter - Troubleshooting Datenbank
// Baumdiagramm-basiertes Problemlösungssystem für US Wohntrailer

const troubleshootingData = {
    electrical: {
        id: 'electrical',
        title: 'Elektrik & Strom',
        icon: 'fas fa-bolt',
        color: '#d97706',
        description: 'Probleme mit Stromversorgung, Beleuchtung, Batterien und elektrischen Systemen',
        
        tree: {
            id: 'elec_start',
            question: 'Was ist Ihr elektrisches Problem?',
            type: 'single-choice',
            options: [
                {
                    id: 'no_power',
                    text: 'Komplett kein Strom im Wohntrailer',
                    next: 'elec_no_power_check'
                },
                {
                    id: 'partial_power',
                    text: 'Nur manche Geräte funktionieren nicht',
                    next: 'elec_partial_power'
                },
                {
                    id: 'lights_issue',
                    text: 'Problem mit der Beleuchtung',
                    next: 'elec_lights_check'
                },
                {
                    id: 'battery_issue',
                    text: 'Batterie-Probleme',
                    next: 'elec_battery_check'
                },
                {
                    id: 'outlet_issue',
                    text: 'Steckdosen funktionieren nicht',
                    next: 'elec_outlet_check'
                }
            ]
        },
        
        steps: {
            elec_no_power_check: {
                id: 'elec_no_power_check',
                question: 'Ist der Wohntrailer an das Stromnetz angeschlossen?',
                type: 'yes-no',
                instructions: [
                    'Prüfen Sie, ob das Stromkabel richtig eingesteckt ist',
                    'Kontrollieren Sie den Hauptschalter am Anschluss',
                    'Überprüfen Sie die Sicherungen im Verteilerkasten'
                ],
                yes: 'elec_main_breaker',
                no: 'solution_connect_power'
            },
            
            elec_main_breaker: {
                id: 'elec_main_breaker',
                question: 'Ist der Hauptsicherungsschalter eingeschaltet?',
                type: 'checklist',
                instructions: [
                    'Öffnen Sie den elektrischen Verteilerkasten',
                    'Suchen Sie den Hauptschalter (meist der größte Schalter)',
                    'Überprüfen Sie die Position des Schalters'
                ],
                items: [
                    {
                        id: 'main_breaker_on',
                        text: 'Hauptschalter steht auf "ON" oder "EIN"',
                        critical: true
                    },
                    {
                        id: 'no_tripped_breakers',
                        text: 'Keine Sicherungen sind ausgelöst',
                        action: 'elec_reset_breakers'
                    },
                    {
                        id: 'connections_tight',
                        text: 'Alle Verbindungen sind fest',
                        warning: 'Nicht bei eingeschaltetem Strom berühren!'
                    }
                ],
                next: 'elec_voltage_test'
            },
            
            elec_voltage_test: {
                id: 'elec_voltage_test',
                question: 'Haben Sie ein Multimeter zur Spannungsmessung?',
                type: 'yes-no',
                yes: 'elec_measure_voltage',
                no: 'solution_call_electrician'
            },
            
            elec_partial_power: {
                id: 'elec_partial_power',
                question: 'Welche Bereiche funktionieren nicht?',
                type: 'multiple-choice',
                options: [
                    {
                        id: 'kitchen_area',
                        text: 'Küche (Steckdosen, Geräte)',
                        next: 'elec_kitchen_check'
                    },
                    {
                        id: 'bedroom_area',
                        text: 'Schlafbereich',
                        next: 'elec_bedroom_check'
                    },
                    {
                        id: 'bathroom_area',
                        text: 'Badezimmer',
                        next: 'elec_bathroom_check'
                    },
                    {
                        id: 'exterior_lights',
                        text: 'Außenbeleuchtung',
                        next: 'elec_exterior_check'
                    }
                ]
            },
            
            elec_lights_check: {
                id: 'elec_lights_check',
                question: 'Welche Art von Beleuchtungsproblem haben Sie?',
                type: 'single-choice',
                options: [
                    {
                        id: 'all_lights_off',
                        text: 'Alle Lichter funktionieren nicht',
                        next: 'elec_lighting_circuit'
                    },
                    {
                        id: 'some_lights_off',
                        text: 'Nur bestimmte Lichter funktionieren nicht',
                        next: 'elec_individual_lights'
                    },
                    {
                        id: 'lights_dim',
                        text: 'Lichter sind schwach/dimm',
                        next: 'elec_voltage_drop'
                    },
                    {
                        id: 'lights_flicker',
                        text: 'Lichter flackern',
                        next: 'elec_connection_loose'
                    }
                ]
            },
            
            elec_battery_check: {
                id: 'elec_battery_check',
                question: 'Führen Sie eine Batterieprüfung durch:',
                type: 'checklist',
                instructions: [
                    'Öffnen Sie das Batteriefach',
                    'Prüfen Sie die 12V-Bordbatterie',
                    'VORSICHT: Tragen Sie Handschuhe und Schutzbrille'
                ],
                items: [
                    {
                        id: 'battery_connections',
                        text: 'Batteriekabel sind fest angezogen',
                        critical: true
                    },
                    {
                        id: 'no_corrosion',
                        text: 'Keine Korrosion an den Anschlüssen',
                        action: 'clean_battery_terminals'
                    },
                    {
                        id: 'battery_water_level',
                        text: 'Batteriesäure-Niveau ist ausreichend',
                        warning: 'Nur bei wartbaren Batterien prüfen'
                    },
                    {
                        id: 'battery_age',
                        text: 'Batterie ist nicht älter als 3-5 Jahre',
                        info: 'Prüfen Sie das Herstellungsdatum'
                    }
                ],
                next: 'elec_battery_voltage'
            }
        },
        
        solutions: {
            solution_connect_power: {
                id: 'solution_connect_power',
                type: 'step-by-step',
                title: 'Stromversorgung anschließen',
                severity: 'info',
                steps: [
                    {
                        title: 'Stromkabel prüfen',
                        content: 'Stellen Sie sicher, dass das 30A/50A-Stromkabel unbeschädigt ist',
                        image: 'power-cable.jpg'
                    },
                    {
                        title: 'Anschluss am Campingplatz',
                        content: 'Verbinden Sie das Kabel fest mit der Stromstation',
                        warning: 'Schalten Sie zuerst den Hauptschalter aus!'
                    },
                    {
                        title: 'Hauptschalter einschalten',
                        content: 'Schalten Sie den Hauptschalter am Verteilerkasten ein'
                    }
                ],
                nextSteps: ['Testen Sie die Stromversorgung', 'Bei weiteren Problemen: Elektriker kontaktieren']
            },
            
            solution_call_electrician: {
                id: 'solution_call_electrician',
                type: 'emergency',
                title: 'Fachmann kontaktieren',
                severity: 'warning',
                message: 'Für weitere Diagnosen wird spezielles Equipment benötigt. Kontaktieren Sie einen qualifizierten Elektriker.',
                contacts: [
                    {
                        name: 'Truckshop Service-Hotline',
                        phone: '+49 (0) 123 456789',
                        hours: 'Mo-Fr: 8-18 Uhr, Sa: 9-14 Uhr'
                    }
                ],
                safetyTips: [
                    'Schalten Sie den Hauptstrom aus',
                    'Berühren Sie keine freiliegenden Kabel',
                    'Verwenden Sie keine beschädigten Geräte'
                ]
            }
        }
    },
    
    water: {
        id: 'water',
        title: 'Wasser & Sanitär',
        icon: 'fas fa-tint',
        color: '#0ea5e9',
        description: 'Wasserpumpe, Leitungen, Toilette, Dusche und Abwassersysteme',
        
        tree: {
            id: 'water_start',
            question: 'Welches Wasserproblem tritt auf?',
            type: 'single-choice',
            options: [
                {
                    id: 'no_water',
                    text: 'Kein Wasser aus den Hähnen',
                    next: 'water_no_flow'
                },
                {
                    id: 'low_pressure',
                    text: 'Niedriger Wasserdruck',
                    next: 'water_pressure_check'
                },
                {
                    id: 'pump_noise',
                    text: 'Wasserpumpe macht Geräusche',
                    next: 'water_pump_noise'
                },
                {
                    id: 'toilet_issue',
                    text: 'Toiletten-Problem',
                    next: 'water_toilet_check'
                },
                {
                    id: 'leak_issue',
                    text: 'Wasserleck/Undichtigkeit',
                    next: 'water_leak_locate'
                }
            ]
        },
        
        steps: {
            water_no_flow: {
                id: 'water_no_flow',
                question: 'Grundlegende Wasserversorgung prüfen:',
                type: 'checklist',
                instructions: [
                    'Prüfen Sie die Wasserversorgung Schritt für Schritt',
                    'Beginnen Sie mit den einfachsten Ursachen'
                ],
                items: [
                    {
                        id: 'water_tank_full',
                        text: 'Wassertank ist gefüllt (mindestens 1/4)',
                        critical: true,
                        action: 'fill_water_tank'
                    },
                    {
                        id: 'pump_switch_on',
                        text: 'Wasserpumpen-Schalter ist eingeschaltet',
                        critical: true
                    },
                    {
                        id: 'pump_fuse_ok',
                        text: 'Sicherung der Wasserpumpe ist intakt',
                        action: 'check_pump_fuse'
                    },
                    {
                        id: 'water_heater_bypass',
                        text: 'Warmwasserbereiter ist nicht im Bypass-Modus'
                    }
                ],
                next: 'water_pump_prime'
            },
            
            water_pump_prime: {
                id: 'water_pump_prime',
                question: 'Wasserpumpe entlüften (Prime):',
                type: 'step-by-step',
                instructions: [
                    'Die Pumpe muss möglicherweise entlüftet werden',
                    'Folgen Sie diesen Schritten genau'
                ],
                steps: [
                    {
                        title: 'Alle Wasserhähne öffnen',
                        content: 'Öffnen Sie alle Heiß- und Kaltwasserhähne vollständig'
                    },
                    {
                        title: 'Pumpe 2-3 Minuten laufen lassen',
                        content: 'Lassen Sie die Pumpe arbeiten, auch wenn noch kein Wasser kommt'
                    },
                    {
                        title: 'Auf Wasserfluss warten',
                        content: 'Warten Sie, bis Wasser gleichmäßig aus allen Hähnen fließt'
                    },
                    {
                        title: 'Hähne einzeln schließen',
                        content: 'Schließen Sie die Hähne einer nach dem anderen'
                    }
                ],
                next: 'water_flow_test'
            },
            
            water_pressure_check: {
                id: 'water_pressure_check',
                question: 'Wo tritt der niedrige Wasserdruck auf?',
                type: 'multiple-choice',
                options: [
                    {
                        id: 'all_taps_low',
                        text: 'Alle Wasserhähne betroffen',
                        next: 'water_system_pressure'
                    },
                    {
                        id: 'hot_water_only',
                        text: 'Nur Warmwasser betroffen',
                        next: 'water_heater_check'
                    },
                    {
                        id: 'kitchen_only',
                        text: 'Nur Küche betroffen',
                        next: 'water_kitchen_filter'
                    },
                    {
                        id: 'shower_only',
                        text: 'Nur Dusche betroffen',
                        next: 'water_shower_head'
                    }
                ]
            },
            
            water_toilet_check: {
                id: 'water_toilet_check',
                question: 'Welches Toiletten-Problem liegt vor?',
                type: 'single-choice',
                options: [
                    {
                        id: 'toilet_wont_flush',
                        text: 'Toilette spült nicht',
                        next: 'toilet_flush_system'
                    },
                    {
                        id: 'toilet_leaks',
                        text: 'Toilette leckt',
                        next: 'toilet_leak_check'
                    },
                    {
                        id: 'toilet_clogged',
                        text: 'Toilette ist verstopft',
                        next: 'toilet_unclog'
                    },
                    {
                        id: 'toilet_smells',
                        text: 'Unangenehme Gerüche',
                        next: 'toilet_ventilation'
                    }
                ]
            }
        },
        
        solutions: {
            solution_fill_tank: {
                id: 'solution_fill_tank',
                type: 'step-by-step',
                title: 'Wassertank auffüllen',
                severity: 'info',
                steps: [
                    {
                        title: 'Tankeinfüllstutzen finden',
                        content: 'Lokalisieren Sie den Wassertank-Einfüllstutzen (meist außen)'
                    },
                    {
                        title: 'Sauberes Wasser verwenden',
                        content: 'Verwenden Sie nur Trinkwasser oder gefiltertes Wasser'
                    },
                    {
                        title: 'Tank nicht überfüllen',
                        content: 'Füllen Sie bis der Überlauf anzeigt, dass der Tank voll ist'
                    }
                ],
                tips: [
                    'Prüfen Sie regelmäßig den Wasserstand',
                    'Verwenden Sie einen Wasserfilter am Einlass'
                ]
            }
        }
    },
    
    heating: {
        id: 'heating',
        title: 'Heizung & Gas',
        icon: 'fas fa-fire',
        color: '#dc2626',
        description: 'Gasheizung, Propangas, Warmwasser und Klimaanlage',
        
        tree: {
            id: 'heating_start',
            question: 'Welches Heizungs-/Gas-Problem haben Sie?',
            type: 'single-choice',
            options: [
                {
                    id: 'no_heat',
                    text: 'Heizung funktioniert nicht',
                    next: 'heating_no_heat_check'
                },
                {
                    id: 'no_hot_water',
                    text: 'Kein warmes Wasser',
                    next: 'heating_hot_water_check'
                },
                {
                    id: 'gas_smell',
                    text: 'Gasgeruch',
                    next: 'gas_safety_check'
                },
                {
                    id: 'ac_not_cooling',
                    text: 'Klimaanlage kühlt nicht',
                    next: 'ac_cooling_check'
                }
            ]
        },
        
        steps: {
            gas_safety_check: {
                id: 'gas_safety_check',
                question: 'GASGERUCH ERKANNT - SICHERHEITSMASSNAHMEN',
                type: 'emergency-checklist',
                severity: 'danger',
                instructions: [
                    'SOFORT handeln - Gasgeruch ist gefährlich!',
                    'Befolgen Sie diese Schritte genau und schnell'
                ],
                items: [
                    {
                        id: 'no_flames_sparks',
                        text: 'KEINE Flammen, Funken oder elektrische Schalter betätigen',
                        critical: true
                    },
                    {
                        id: 'turn_off_gas',
                        text: 'Gashauptventil sofort schließen',
                        critical: true
                    },
                    {
                        id: 'ventilate_area',
                        text: 'Alle Fenster und Türen öffnen',
                        critical: true
                    },
                    {
                        id: 'evacuate_if_strong',
                        text: 'Bei starkem Geruch: Wohntrailer verlassen',
                        critical: true
                    }
                ],
                next: 'solution_gas_emergency'
            }
        },
        
        solutions: {
            solution_gas_emergency: {
                id: 'solution_gas_emergency',
                type: 'emergency',
                title: 'Gas-Notfall Protokoll',
                severity: 'danger',
                message: 'Bei Gasgeruch besteht akute Explosionsgefahr. Handeln Sie sofort!',
                immediateActions: [
                    'Gashauptventil schließen',
                    'Wohntrailer verlassen',
                    'Mindestens 15 Meter Abstand halten',
                    'Professionelle Hilfe rufen'
                ],
                contacts: [
                    {
                        name: 'Gasnotdienst',
                        phone: '112',
                        available: '24/7 Notfall'
                    },
                    {
                        name: 'Truckshop Gas-Service',
                        phone: '+49 (0) 123 456789',
                        hours: 'Mo-Fr: 8-18 Uhr'
                    }
                ]
            }
        }
    },
    
    mechanical: {
        id: 'mechanical',
        title: 'Mechanik',
        icon: 'fas fa-cog',
        color: '#6b7280',
        description: 'Achsen, Reifen, Bremsen, Kupplung und mechanische Probleme',
        
        tree: {
            id: 'mech_start',
            question: 'Welches mechanische Problem tritt auf?',
            type: 'single-choice',
            options: [
                {
                    id: 'tire_problem',
                    text: 'Reifen-Problem',
                    next: 'mech_tire_check'
                },
                {
                    id: 'brake_issue',
                    text: 'Bremsen-Problem',
                    next: 'mech_brake_check'
                },
                {
                    id: 'hitch_problem',
                    text: 'Kupplungs-Problem',
                    next: 'mech_hitch_check'
                },
                {
                    id: 'leveling_issue',
                    text: 'Nivellierung/Stützen',
                    next: 'mech_leveling_check'
                }
            ]
        },
        
        steps: {
            mech_tire_check: {
                id: 'mech_tire_check',
                question: 'Reifen-Inspektion durchführen:',
                type: 'checklist',
                instructions: [
                    'Prüfen Sie alle Reifen gründlich',
                    'Verwenden Sie einen Reifendruckmesser',
                    'Bei Unsicherheit: Fachmann konsultieren'
                ],
                items: [
                    {
                        id: 'tire_pressure',
                        text: 'Reifendruck entspricht den Herstellerangaben',
                        critical: true,
                        info: 'Angaben meist auf Reifenflanke oder Türschild'
                    },
                    {
                        id: 'tire_tread',
                        text: 'Profiltiefe ist ausreichend (min. 1,6mm)',
                        action: 'measure_tread_depth'
                    },
                    {
                        id: 'no_tire_damage',
                        text: 'Keine Schnitte, Beulen oder Fremdkörper',
                        warning: 'Beschädigte Reifen sofort ersetzen'
                    },
                    {
                        id: 'tire_age',
                        text: 'Reifen sind nicht älter als 6 Jahre',
                        info: 'DOT-Nummer auf der Reifenflanke prüfen'
                    }
                ],
                next: 'mech_tire_action'
            }
        }
    },
    
    appliances: {
        id: 'appliances',
        title: 'Geräte',
        icon: 'fas fa-blender',
        color: '#059669',
        description: 'Kühlschrank, Mikrowelle, Ofen und andere Haushaltsgeräte',
        
        tree: {
            id: 'appliance_start',
            question: 'Welches Gerät bereitet Probleme?',
            type: 'single-choice',
            options: [
                {
                    id: 'fridge_issue',
                    text: 'Kühlschrank kühlt nicht',
                    next: 'appliance_fridge_check'
                },
                {
                    id: 'microwave_issue',
                    text: 'Mikrowelle funktioniert nicht',
                    next: 'appliance_microwave_check'
                },
                {
                    id: 'ac_issue',
                    text: 'Klimaanlage-Problem',
                    next: 'appliance_ac_check'
                }
            ]
        }
    },
    
    other: {
        id: 'other',
        title: 'Sonstiges',
        icon: 'fas fa-question',
        color: '#7c3aed',
        description: 'Andere Probleme, Wartung und allgemeine Fragen',
        
        tree: {
            id: 'other_start',
            question: 'Welche Art von Problem haben Sie?',
            type: 'single-choice',
            options: [
                {
                    id: 'maintenance',
                    text: 'Wartungs-Fragen',
                    next: 'other_maintenance'
                },
                {
                    id: 'setup_help',
                    text: 'Aufbau/Setup-Hilfe',
                    next: 'other_setup'
                },
                {
                    id: 'winterizing',
                    text: 'Winterfestmachung',
                    next: 'other_winterize'
                }
            ]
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