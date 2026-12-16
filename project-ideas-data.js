// ElectroGuide curated ECE project ideas. Format: title|track|project objective
window.ELECTROGUIDE_IDEAS = {
BEGINNER: `
LED polarity and resistor trainer|BASIC|Build a small board that demonstrates LED polarity and current limiting with selectable resistors.
555 timer LED flasher|ANALOG|Create an adjustable astable oscillator and measure its frequency and duty cycle.
Push-button debounce demonstrator|DIGITAL|Compare hardware RC debounce with software debounce and observe false triggering.
LDR automatic night lamp|SENSORS|Switch an LED automatically based on ambient light using a calibrated threshold.
Temperature alarm using LM35|SENSORS|Measure temperature and trigger an indicator when a set threshold is crossed.
Water level indicator|SENSORS|Detect multiple tank levels with probes and show level status using LEDs.
Soil moisture indicator|SENSORS|Measure soil moisture and show dry, moderate and wet conditions.
Clap switch|ANALOG|Detect a sound pulse and toggle an LED with timing-based noise rejection.
Touch switch using TTP223|DIGITAL|Use a capacitive touch module as a digital control input.
Electronic dice|DIGITAL|Generate a pseudo-random number from one to six and display it with LEDs.
LED chaser with speed control|DIGITAL|Create a running LED pattern with adjustable speed using a potentiometer.
Seven-segment counter|DIGITAL|Count button presses and display digits on a seven-segment display.
Digital visitor counter|SENSORS|Count entries and exits using two IR sensors and display occupancy.
IR obstacle detector|SENSORS|Detect nearby objects and activate a buzzer or indicator.
Ultrasonic distance meter|SENSORS|Measure distance and show the result on an LCD or OLED.
Parking distance warning|SENSORS|Use distance thresholds to produce slow, medium and fast beeps.
Rain detection alarm|SENSORS|Detect water on a sensor plate and provide a warning.
Gas leakage demonstrator|SENSORS|Read a gas sensor module and trigger a low-voltage warning indicator.
Door-open alarm|SENSORS|Detect door state with a reed switch and sound an alert.
PIR motion detector|SENSORS|Detect movement and control an indicator with a timeout.
DC motor speed controller|POWER|Control a small DC motor with PWM and compare speed at different duty cycles.
Mini traffic light controller|DIGITAL|Implement traffic-light timing as a finite-state machine.
Automatic street-light prototype|SENSORS|Switch low-voltage lamps based on ambient light and a manual override.
Battery voltage indicator|ANALOG|Scale a safe low-voltage battery signal and display approximate voltage bands.
USB-powered 5 V supply monitor|POWER|Measure a regulated 5 V rail and indicate undervoltage or overvoltage.
Regulated 5 V supply trainer|POWER|Build a low-current regulated supply and study input/output ripple.
Diode rectifier comparison board|ANALOG|Compare half-wave and bridge rectifier output using a low-voltage AC source.
Zener diode voltage reference|ANALOG|Build a simple shunt reference and measure load regulation.
Transistor as a switch|ANALOG|Drive an LED or small low-voltage load with an NPN transistor.
Transistor common-emitter amplifier|ANALOG|Build a small-signal amplifier and measure voltage gain.
Op-amp comparator with hysteresis|ANALOG|Create a threshold detector with separate switching points.
Non-inverting op-amp amplifier|ANALOG|Set a closed-loop gain using feedback resistors and test frequency response.
Inverting op-amp amplifier|ANALOG|Study phase inversion and gain using an op-amp feedback network.
Active low-pass filter|ANALOG|Build a first-order active filter and measure its cutoff frequency.
Passive RC filter kit|ANALOG|Compare low-pass and high-pass RC response at different frequencies.
Microphone sound-level indicator|ANALOG|Amplify an audio envelope and display approximate sound intensity.
Audio tone generator|ANALOG|Generate audible tones and change pitch using a timer or oscillator.
Simple FM radio receiver study|RF|Explore an FM receiver module and identify antenna, tuning and audio stages.
UART loopback tester|EMBEDDED|Transmit and receive serial data and verify baud-rate settings.
I2C sensor readout|EMBEDDED|Read a digital sensor and display raw and converted measurements.
SPI display interface|EMBEDDED|Connect a small display over SPI and draw text or simple graphics.
Arduino reaction-time game|EMBEDDED|Measure response time between an LED cue and a button press.
Bluetooth LED controller|COMMUNICATION|Control low-voltage LEDs from a phone over Bluetooth serial.
IR remote decoder|COMMUNICATION|Decode remote-control button codes and map them to outputs.
RFID attendance demonstrator|COMMUNICATION|Read RFID tags and log unique IDs with timestamps.
Simple line-following robot|ROBOTICS|Follow a dark line using IR sensors and motor-speed correction.
Obstacle-avoiding robot|ROBOTICS|Detect obstacles and choose a safe direction using distance sensing.
Mini servo position controller|CONTROL|Set servo angle using a potentiometer and map input to position.
Digital stopwatch with lap button|DIGITAL|Build a timer with start, stop, reset and lap functions.
Electronic quiz buzzer system|DIGITAL|Detect the first team button and lock out later presses until reset.
`,
INTERMEDIATE: `
ESP32 environmental data logger|EMBEDDED|Record temperature, humidity and pressure with timestamps to an SD card.
Wi-Fi weather dashboard|COMMUNICATION|Publish local sensor readings to a browser dashboard over Wi-Fi.
BLE sensor beacon|COMMUNICATION|Broadcast periodic sensor values and display them on a phone.
LoRa point-to-point telemetry|COMMUNICATION|Send sensor packets between two nodes and measure range and packet loss.
Wireless water-tank monitor|COMMUNICATION|Send tank level readings to a receiver and generate threshold alerts.
Smart energy monitor demonstrator|POWER|Measure low-voltage DC voltage and current and calculate power and energy.
Solar panel performance logger|POWER|Log panel voltage, current and estimated power under changing light.
MPPT algorithm simulator|CONTROL|Compare perturb-and-observe and incremental-conductance tracking using recorded panel data.
Dual-axis solar tracker|CONTROL|Use light sensors and servo motors to orient a small panel toward a light source.
BLDC motor speed controller study|POWER|Control a low-voltage BLDC driver and measure speed response.
Closed-loop DC motor controller|CONTROL|Use encoder feedback and a PID controller to regulate motor speed.
Stepper motor position controller|CONTROL|Move a stepper motor to commanded positions with homing and limit switches.
Digital PID temperature controller|CONTROL|Regulate a low-voltage heater demonstrator using sensor feedback.
Automatic fan speed controller|CONTROL|Vary fan PWM from temperature readings with hysteresis and fault handling.
CAN bus node pair|COMMUNICATION|Exchange framed messages between two microcontroller nodes over CAN.
Modbus RTU sensor node|COMMUNICATION|Implement register-based communication over an RS-485 transceiver.
RS-485 multi-drop network demo|COMMUNICATION|Connect multiple addressed nodes and study termination and biasing.
USB-to-UART interface board|EMBEDDED|Design a serial bridge with ESD protection and selectable logic voltage.
ESP32 custom development board|EMBEDDED|Create a module-based controller PCB with USB-UART, reset, boot and power circuits.
STM32 sensor acquisition board|EMBEDDED|Build a microcontroller board with SWD programming and multiple sensor interfaces.
I2C bus scanner and analyser|EMBEDDED|Discover device addresses and log bus transactions and timing.
SPI flash memory programmer|EMBEDDED|Read, erase and write an external SPI flash device with verification.
SD card data acquisition system|EMBEDDED|Sample sensors, buffer data and store structured records on removable storage.
GPS location logger|COMMUNICATION|Parse GNSS NMEA messages and save position, time and speed.
GPS-disciplined clock demonstrator|COMMUNICATION|Use GNSS time pulses to compare clock drift and timing accuracy.
RFID access-control demonstrator|EMBEDDED|Authenticate test cards and drive a low-voltage lock simulator with event logging.
Fingerprint-based access logger|EMBEDDED|Interface a fingerprint module and record successful or rejected attempts.
Digital keypad security system|DIGITAL|Scan a matrix keypad, validate a code and implement lockout timing.
Smart classroom occupancy counter|SENSORS|Combine directional sensing and a display to estimate room occupancy.
Air-quality monitor with calibration|SENSORS|Combine particulate or gas sensors and compare readings with a reference instrument.
Vibration monitoring node|SENSORS|Capture accelerometer data and calculate RMS and peak vibration levels.
Machine runtime and fault logger|AUTOMATION|Track run states, fault inputs and operating hours for a small motor rig.
Mini PLC trainer|AUTOMATION|Implement digital inputs, relay outputs, timers, counters and interlocks.
Conveyor belt object sorter|ROBOTICS|Detect objects and route them using a servo gate and conveyor motor.
Maze-solving robot|ROBOTICS|Map junction decisions and implement a repeatable maze-solving strategy.
Bluetooth gesture-controlled robot|ROBOTICS|Translate IMU gestures into wireless movement commands with a safe stop.
Robotic arm with inverse kinematics|ROBOTICS|Control a small multi-servo arm and calculate target joint positions.
Computer-vision object counter|ROBOTICS|Use a camera and edge processor to detect and count objects on a bench.
Digital audio equalizer|DSP|Implement adjustable audio bands and compare frequency response.
FIR audio filter on microcontroller|DSP|Design an FIR filter and process sampled audio in real time.
FFT-based spectrum analyser|DSP|Sample an audio signal and display dominant frequency bins.
Digital frequency meter|DIGITAL|Measure input pulse frequency and duty cycle using timer capture.
PWM waveform generator|DIGITAL|Generate adjustable PWM and measure timing accuracy and jitter.
Function generator using DDS module|ANALOG|Generate sine, square and triangle test signals with selectable frequency.
Active band-pass filter design|ANALOG|Design a filter for a target band and validate gain and bandwidth.
Instrumentation amplifier sensor front end|ANALOG|Amplify a small differential sensor signal and evaluate common-mode rejection.
Low-noise photodiode amplifier|ANALOG|Convert photodiode current into voltage and study bandwidth and noise.
Buck converter prototype with feedback|POWER|Build a low-voltage switching converter and measure efficiency and ripple.
Battery health data monitor|POWER|Log voltage, current and temperature trends for a protected battery pack.
`,
ADVANCED: `
FPGA-based digital logic analyser|FPGA|Capture digital channels into memory and display timing traces on a host.
FPGA UART and SPI protocol core|FPGA|Design synthesizable serial interfaces and verify them with simulation testbenches.
FPGA-based PWM motor controller|FPGA|Generate deterministic PWM channels with encoder capture and fault shutdown.
RISC-V soft-core microcontroller|FPGA|Integrate a soft processor, memory, UART and GPIO on an FPGA development board.
Hardware accelerator for FIR filtering|FPGA|Implement a pipelined FIR filter and compare throughput and resource use.
Real-time audio effects processor|DSP|Implement echo, reverb or filtering with codec interfacing and fixed-point arithmetic.
Adaptive noise cancellation system|DSP|Use an adaptive LMS filter to reduce correlated noise in a sampled signal.
Speech feature extraction unit|DSP|Compute framing, windowing, FFT and MFCC features for speech analysis.
OFDM baseband transceiver demonstrator|DSP|Implement modulation, cyclic prefix, channel estimation and equalization in simulation or SDR.
QPSK modem with synchronization|DSP|Build a baseband QPSK link with carrier and timing recovery.
Error-control coding laboratory|DSP|Compare convolutional, Reed-Solomon and LDPC coding using BER curves.
MIMO channel simulation and detector|DSP|Model a multi-antenna channel and compare ZF and MMSE detection.
Software-defined radio spectrum monitor|RF|Use an SDR receiver to inspect spectrum occupancy and characterize signals lawfully.
SDR FM receiver with RDS study|RF|Demodulate broadcast FM and explore stereo and RDS processing.
RFID reader antenna matching study|RF|Measure antenna impedance and tune a matching network for a permitted RFID module.
2.4 GHz antenna design and measurement|RF|Simulate and measure a compact antenna and compare return loss and radiation pattern.
Microstrip band-pass filter design|RF|Synthesize a microwave filter and validate S-parameters with simulation or VNA.
RF low-noise amplifier design|RF|Design a stable low-noise front end and evaluate gain, noise figure and matching.
RF power amplifier linearity study|RF|Characterize a low-power RF amplifier for gain compression and harmonic distortion.
PLL frequency synthesizer demonstrator|RF|Build or simulate a phase-locked loop and measure lock range and phase noise.
GNSS signal acquisition simulator|DSP|Generate test signals and implement code-phase and Doppler acquisition offline.
Satellite link budget and fade simulator|COMMUNICATION|Model EIRP, path loss, antenna gain, noise temperature and rain fade.
Optical fibre link BER analyser|COMMUNICATION|Model attenuation, dispersion and receiver noise and calculate BER.
Visible-light communication link|COMMUNICATION|Transmit data using modulated LEDs and recover it with a photodiode receiver.
LoRa mesh routing prototype|COMMUNICATION|Build addressed multi-hop packets with acknowledgements, retries and route discovery.
Secure wireless sensor network|COMMUNICATION|Implement device identity, authenticated packets, replay protection and key rotation.
Industrial IoT gateway with MQTT|AUTOMATION|Bridge fieldbus sensor data to an authenticated MQTT broker with buffering.
Condition monitoring with edge ML|AUTOMATION|Extract vibration features and classify machine states on an edge processor.
Predictive maintenance data platform|AUTOMATION|Collect motor data, build a baseline and evaluate anomaly-detection models.
Multi-axis CNC motion controller|CONTROL|Coordinate stepper axes with acceleration profiles, limit switches and emergency stop.
Autonomous mobile robot navigation|ROBOTICS|Fuse wheel odometry and range sensing for mapped indoor navigation.
Visual SLAM robot demonstrator|ROBOTICS|Estimate camera motion and build a small-scale map in a controlled environment.
Drone attitude stabilisation simulator|CONTROL|Model IMU fusion and PID attitude loops before any safe, supervised flight tests.
Power-factor correction demonstrator|POWER|Design a low-voltage educational PFC model and analyse input current shaping.
Synchronous buck converter design|POWER|Design a synchronous converter and evaluate switching loss, ripple and thermal behaviour.
Digital power supply with telemetry|POWER|Implement programmable voltage/current limits, logging and fault reporting.
Battery pack monitor with cell balancing study|POWER|Measure cell voltages and compare passive balancing strategies using a protected lab setup.
Grid-tied inverter control simulation|POWER|Model PLL, current control and protection logic without connecting an unapproved prototype to the grid.
Three-phase inverter motor-drive simulation|POWER|Generate space-vector PWM and study motor current and torque response in simulation.
High-resolution data acquisition system|EMBEDDED|Design a multi-channel ADC front end with timing, calibration and isolated interfaces.
Precision thermocouple measurement unit|ANALOG|Implement cold-junction compensation, filtering and calibration for thermocouple inputs.
Low-noise ECG educational acquisition front end|BIOMEDICAL|Study instrumentation amplification, filtering and safe isolated acquisition using a simulator or approved kit.
Pulse oximeter signal-processing demonstrator|BIOMEDICAL|Process red and infrared photoplethysmography signals and evaluate motion artefacts on a simulator.
FPGA image-processing pipeline|FPGA|Implement streaming filters and edge detection with pipelined pixel processing.
ASIC RTL design and verification mini-flow|VLSI|Write synthesizable RTL, build testbenches and inspect synthesis area and timing reports.
Low-power sensor node with energy harvesting|POWER|Combine energy storage, duty cycling and sensor sampling to extend autonomous operation.
High-speed PCB signal-integrity evaluation board|EMBEDDED|Evaluate controlled impedance, return paths, crosstalk and eye diagrams on a safe test board.
Automotive radar perception pipeline|DSP|Process recorded radar point clouds for object detection and tracking in an offline research pipeline.
Hardware-in-the-loop power converter validation|POWER|Connect a simulated plant to a low-voltage controller and validate control and fault responses.
`,
EXPERT: `
Custom RISC-V SoC with bus fabric|VLSI|Integrate a RISC-V core, memory map, peripherals and verification environment into a complete SoC.
Out-of-order processor microarchitecture study|VLSI|Model issue queues, register renaming and reorder-buffer behaviour and evaluate IPC.
Cache-coherence protocol simulator|VLSI|Implement a multi-core coherence model and analyse traffic, latency and correctness.
Low-power RTL optimisation and clock gating|VLSI|Compare switching activity, clock-gating strategies and power estimates across RTL variants.
FPGA-based 5G NR physical-layer chain|DSP|Prototype selected OFDM, coding, modulation and synchronisation blocks on FPGA or SDR.
Massive-MIMO beamforming testbed|DSP|Model or prototype channel estimation and beamforming for a multi-antenna array.
Advanced LDPC decoder architecture|DSP|Implement a layered decoder and compare throughput, latency and memory bandwidth.
Hardware-accelerated polar-code decoder|DSP|Design a parallel decoder architecture and evaluate error-rate and resource trade-offs.
Real-time radar range-Doppler processor|DSP|Process sampled radar data into range-Doppler maps using controlled lab signals or simulation.
FMCW radar signal-processing demonstrator|RF|Generate simulated chirps and implement range, velocity and angle estimation.
Phased-array antenna beam-steering model|RF|Model array factors, phase shifters, sidelobes and scan loss across steering angles.
Wideband RF front-end architecture|RF|Develop a receiver chain with filtering, gain control, matching and measured noise budget.
Microwave dielectric resonator filter|RF|Design a resonator-based filter and optimise coupling and insertion loss in simulation.
mmWave channel sounding and modelling|RF|Study path loss, blockage and multipath using safe conducted or simulated test setups.
Low-phase-noise frequency synthesizer|RF|Design a PLL synthesizer architecture and evaluate phase-noise contributors.
GNSS software receiver|DSP|Implement acquisition, tracking loops, navigation-message decoding and positioning from recorded public test data.
Multi-constellation GNSS interference monitor|RF|Analyse recorded GNSS-band data and classify interference signatures without transmitting.
Satellite adaptive coding and modulation simulator|COMMUNICATION|Adapt modulation and coding to channel quality and compare throughput and availability.
LEO satellite handover and routing simulator|COMMUNICATION|Model moving satellite topology, link windows, routing and end-to-end delay.
Optical coherent communication DSP chain|DSP|Model carrier recovery, equalisation and coherent detection for a fibre link.
High-speed optical link dispersion compensation|COMMUNICATION|Compare chromatic-dispersion compensation methods and quantify BER impact.
Secure delay-tolerant mesh network|COMMUNICATION|Design store-carry-forward routing with authenticated messages and intermittent links.
Resilient disaster-response communication network|COMMUNICATION|Prototype offline multi-hop messaging with acknowledgements, priorities and network partition recovery.
Ultra-low-power wake-up radio node|COMMUNICATION|Design a low-power always-on wake-up receiver concept and measure standby energy.
Energy-neutral LoRa sensor network|POWER|Optimise harvesting, storage, radio duty cycle and reporting intervals for energy neutrality.
Wide-bandgap GaN converter evaluation platform|POWER|Characterise a low-voltage GaN switching stage for switching loss, EMI and thermal behaviour.
High-density multi-phase buck converter|POWER|Design current sharing, compensation and thermal layout for a multi-phase supply.
Bidirectional battery energy-storage converter|POWER|Model charge/discharge control, current limits and protection for a safe low-voltage platform.
Grid-forming inverter control simulation|POWER|Model voltage-source behaviour, droop control and islanded microgrid stability.
Microgrid energy management controller|AUTOMATION|Optimise dispatch among solar, storage and loads under changing operating conditions.
Power quality analyser with harmonic decomposition|DSP|Acquire isolated voltage/current waveforms and calculate harmonics, THD and event metrics.
Motor-drive fault diagnosis using deep learning|AUTOMATION|Train and validate a classifier using labelled vibration/current datasets and embedded inference.
Autonomous robot with visual-inertial odometry|ROBOTICS|Fuse camera and IMU data for robust pose estimation in a controlled indoor environment.
Multi-robot cooperative mapping|ROBOTICS|Coordinate map sharing, task allocation and collision avoidance across robot agents.
Robotic manipulator force-control platform|CONTROL|Implement force/torque feedback and compliant motion on a guarded low-energy manipulator.
Real-time safety PLC architecture demonstrator|AUTOMATION|Develop redundant low-voltage safety logic with diagnostics and fail-safe state transitions.
Medical ultrasound beamforming simulator|BIOMEDICAL|Model array delays, apodisation and beamforming using synthetic echo data.
Wearable ECG arrhythmia analysis research platform|BIOMEDICAL|Analyse open, de-identified ECG datasets with signal-quality checks and validated metrics.
Non-invasive biomedical signal fusion|BIOMEDICAL|Combine multiple educational sensor streams and study synchronisation, filtering and uncertainty.
CMOS image-sensor readout chain study|VLSI|Model pixel readout, correlated double sampling, ADC and noise contributions.
Mixed-signal ADC architecture comparison|VLSI|Compare SAR, pipeline and sigma-delta architectures using behavioural models.
Sigma-delta ADC digital decimation filter|DSP|Design a modulator model and implement CIC/FIR decimation with noise-shaping analysis.
Hardware root-of-trust and secure boot demonstrator|EMBEDDED|Prototype signed firmware verification, secure key storage and rollback protection on supported hardware.
Formal verification of an AXI peripheral|VLSI|Specify bus properties and use assertions/formal tools to verify protocol corner cases.
Chiplet interconnect and NoC performance simulator|VLSI|Model traffic, routing, congestion and latency across a tiled system.
EMI/EMC pre-compliance measurement platform|ANALOG|Build a low-voltage conducted-noise measurement setup and compare filter/layout changes.
High-speed PCB signal-integrity evaluation board|EMBEDDED|Evaluate controlled impedance, return paths, crosstalk and eye diagrams on a safe test board.
Automotive radar perception pipeline|DSP|Process recorded radar point clouds for object detection and tracking in an offline research pipeline.
Real-time Ethernet TSN endpoint|COMMUNICATION|Prototype time-aware scheduling, synchronisation and deterministic traffic on a controlled lab network.
Hardware-in-the-loop power converter validation|POWER|Connect a simulated plant to a low-voltage controller and validate control and fault responses.
`
};
