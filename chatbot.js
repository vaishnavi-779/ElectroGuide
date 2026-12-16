document.addEventListener('DOMContentLoaded', () => {
  const start = document.getElementById('start-chatbot');
  const panel = document.getElementById('chatbot-panel');
  const close = document.getElementById('chatbot-close');
  const input = document.getElementById('chatbot-input');
  const send = document.getElementById('chatbot-send');
  const messages = document.getElementById('chatbot-messages');

  if (!start || !panel || !input || !send || !messages) return;

  function addMessage(text, who) {
    const el = document.createElement('div');
    el.className = 'chat-msg ' + who;
    el.textContent = text;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  }

  // Simple built-in answers: no API key, server, or internet connection required.
  const answers = [
    [/\b(hi|hello|hey|hii|good morning|good afternoon|good evening)\b/i,
      'Hello! 👋 Welcome to ElectroGuide. Ask me a simple electronics or ECE question.'],
    [/\b(who are you|what are you|your name)\b/i,
      'I am ElectroGuide Assistant. I can help with basic electronics, electrical concepts, components, microcontrollers and PCB topics.'],
    [/\b(resistor|resistance)\b/i,
      'A resistor is a passive electronic component that opposes the flow of electric current. It is used to limit current, divide voltage and protect components. Its unit is ohm (Ω).'],
    [/\b(capacitor|capacitance)\b/i,
      'A capacitor is a passive component that stores electrical energy in an electric field. It is commonly used for filtering, smoothing, timing and coupling. Its unit is farad (F).'],
    [/\b(diode)\b/i,
      'A diode is a semiconductor device that mainly allows current to flow in one direction. It has two terminals: anode and cathode. It is used in rectifiers, protection circuits and signal processing.'],
    [/\b(led|light emitting diode)\b/i,
      'LED stands for Light Emitting Diode. It produces light when current flows through it in the forward direction. Always use a suitable current-limiting resistor.'],
    [/\b(transistor|bjt|mosfet)\b/i,
      'A transistor is a semiconductor device used mainly as an electronic switch or amplifier. Common types include BJT and MOSFET. It is a basic building block of digital and analog circuits.'],
    [/\b(arduino|uno)\b/i,
      'Arduino Uno is a beginner-friendly microcontroller development board based on the ATmega328P. It has digital and analog pins and is commonly used for learning electronics and building prototypes.'],
    [/\b(esp32)\b/i,
      'ESP32 is a microcontroller family with built-in Wi-Fi and Bluetooth on many variants. It is widely used in IoT, wireless control, sensors and embedded-system projects.'],
    [/\b(microcontroller)\b/i,
      'A microcontroller is a small computer on a single chip. It usually contains a processor, memory and input/output peripherals. It controls devices in embedded systems.'],
    [/\b(iot|internet of things)\b/i,
      'IoT stands for Internet of Things. It connects physical devices such as sensors and appliances to a network so they can collect, share and act on data.'],
    [/\b(pcb|printed circuit board)\b/i,
      'PCB stands for Printed Circuit Board. It mechanically supports electronic components and connects them using copper tracks. PCBs make circuits compact, reliable and easier to assemble.'],
    [/\b(ac and dc|difference between ac and dc|\bac\b|\bdc\b)\b/i,
      'AC (alternating current) changes direction periodically. DC (direct current) flows in one direction. Mains electricity is AC, while batteries provide DC.'],
    [/\b(voltage|potential difference)\b/i,
      'Voltage is the electrical potential difference between two points. It is the energy transferred per unit charge and is measured in volts (V).'],
    [/\b(current|ampere)\b/i,
      'Electric current is the rate of flow of electric charge. It is measured in amperes (A). Conventional current direction is from positive to negative in the external circuit.'],
    [/\b(ohm.?s law|ohms law)\b/i,
      'Ohm’s law states that voltage is equal to current multiplied by resistance: V = I × R. It applies to an ohmic conductor when physical conditions such as temperature remain constant.'],
    [/\b(power|electrical power)\b/i,
      'Electrical power is the rate at which electrical energy is transferred or used. For a DC circuit, P = V × I. Its SI unit is watt (W).'],
    [/\b(breadboard)\b/i,
      'A breadboard is a reusable board for building and testing circuits without soldering. Its connected internal holes let you insert components and jumper wires easily.'],
    [/\b(sensor)\b/i,
      'A sensor detects a physical quantity such as temperature, light, distance or pressure and converts it into a signal that a circuit or controller can read.'],
    [/\b(embedded system)\b/i,
      'An embedded system is a combination of hardware and software designed to perform a specific task. Examples include washing-machine controllers, digital meters and traffic-light controllers.'],
    [/\b(gate|gate exam)\b/i,
      'GATE is a national-level examination that tests understanding of undergraduate engineering and science subjects. For ECE, important areas include networks, signals, electronic devices, analog and digital circuits, communications and control systems.'],
    [/\b(thank you|thanks|thank u)\b/i,
      'You’re welcome! 😊 Keep learning with ElectroGuide.'],
    [/\b(bye|goodbye)\b/i,
      'Goodbye! Keep exploring and building. ⚡']
  ];

  function getAnswer(question) {
    const q = question.trim();
    for (const [pattern, answer] of answers) {
      if (pattern.test(q)) return answer;
    }
    return 'I’m still learning the common questions in ElectroGuide. Try asking in a simpler way, or ask about a component (resistor, capacitor, diode), Arduino, ESP32, IoT, PCB, voltage, current or Ohm’s law.';
  }

  function ask() {
    const question = input.value.trim();
    if (!question) return;

    addMessage(question, 'user');
    input.value = '';
    send.disabled = true;
    input.disabled = true;

    // Small delay makes the reply feel natural without needing a server.
    window.setTimeout(() => {
      addMessage(getAnswer(question), 'bot');
      send.disabled = false;
      input.disabled = false;
      input.focus();
    }, 250);
  }

  start.addEventListener('click', () => {
    panel.classList.add('open');
    input.focus();
  });

  close?.addEventListener('click', () => panel.classList.remove('open'));
  send.addEventListener('click', ask);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      ask();
    }
  });

  addMessage('Hi! 👋 I’m ElectroGuide Assistant. Ask me about basic electronics, components, Arduino, ESP32, IoT or PCB design.', 'bot');
});
