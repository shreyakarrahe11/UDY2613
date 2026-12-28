export interface ProjectOutcome {
  label: string;
  value: string;
  detail: string;
}

export interface ArchitectureStage {
  step: string;
  title: string;
  layer: string;
  summary: string;
  components: string[];
}

export interface CodeSnippet {
  id: string;
  title: string;
  language: string;
  filename: string;
  caption: string;
  code: string;
}

export interface TechnicalChallenge {
  id: string;
  title: string;
  problem: string;
  resolution: string;
  result: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  filterKey: 'ai-ml' | 'iot' | 'cv';
  timeframe: string;
  summary: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  outcomes: ProjectOutcome[];
  highlights: string[];
  githubUrl: string;
  caseStudy: {
    context: string;
    approach: string;
    engineeringDetails: string[];
    impact: string;
    architectureOverview: string;
    architecture: ArchitectureStage[];
    codeSnippets: CodeSnippet[];
    challenges: TechnicalChallenge[];
  };
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: 'Uday Vaibhav Deshpande',
  shortBrand: 'Uday Deshpande',
  roleLabel: 'Software Developer & CSE (IoT) Undergraduate',
  summary:
    'Computer Science and Engineering (IoT) student with a strong foundation in software engineering, data structures, and machine learning, with hands-on experience building real-time computer vision systems, ML-based fault diagnosis pipelines, and full-stack web applications using the MERN stack. Published a Scopus-indexed IEEE paper (ICDT 2025); a second research paper is under review.',
  location: 'Nagpur, India',
  phone: '+91 9403167613',
  email: 'udesphande2613@gmail.com',
  github: 'https://github.com/UDY2613',
  linkedin: 'https://linkedin.com/in/uday-deshpande-aa1334291',
  institution: 'G.H. Raisoni College of Engineering, Nagpur',
  degree: 'B.Tech, Computer Science & Engineering (IoT)',
  graduationPeriod: '2023–2027',
  cgpa: '9.78',
  portraitPath: '/assets/aistudio/uday_38b385c4.jpg',
  backgroundPortraitPath:
    '/assets/aistudio/Gemini_Generated_Image_3de73162574648fc_defe8ef6.png',
  resumeFilePath: '/assets/aistudio/Uday_Deshpande_R_d02c763f.pdf',
};

export const TYPED_ROLES = [
  'Full Stack Developer',
  'Software Engineer',
  'AI/ML Enthusiast',
  'Computer Science Engineer',
];

export const EDUCATION = [
  {
    degree: 'B.Tech, Computer Science & Engineering (IoT)',
    institution: 'G.H. Raisoni College of Engineering, Nagpur',
    period: '2023–2027',
    score: 'CGPA: 9.78',
    detail: 'Core focus on software engineering, machine learning, data structures, and IoT systems.',
  },
  {
    degree: 'GATE 2026 — Computer Science',
    institution: 'Graduate Aptitude Test in Engineering',
    period: '2026',
    score: 'Qualified',
    detail: 'Qualified in Computer Science and Information Technology.',
  },
  {
    degree: 'HSC (Higher Secondary Certificate)',
    institution: 'Tip Top Convent Secondary and Higher Secondary School',
    period: '2022',
    score: '81.5%',
    detail: 'Science & Mathematics stream.',
  },
  {
    degree: 'SSC (Secondary School Certificate)',
    institution: 'Tip Top Convent Secondary and Higher Secondary School',
    period: '2020',
    score: '97.4%',
    detail: 'Distinction in secondary academics.',
  },
];

export const ABOUT_FACTS = [
  {value: '9.78', label: 'Current CGPA'},
  {value: 'GATE 2026', label: 'CS Qualified'},
  {value: 'IEEE 2025', label: 'Published Paper'},
  {value: '25+', label: 'IEEE CIS Team Led'},
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'solar-pump-digital-twin',
    number: '01',
    title: 'AI-Based Fault Diagnosis in Solar Agricultural Pumps through Digital Twin',
    shortTitle: 'Solar Agricultural Pumps Digital Twin',
    subtitle: 'Physics-informed machine learning & telemetry pipeline',
    category: 'AI / ML · Digital Twin',
    filterKey: 'ai-ml',
    timeframe: 'Jul 2026–Nov 2026',
    summary:
      'Built a Python digital-twin pipeline simulating 1 Hz sensor data across five operating conditions and three weather profiles, cutting rapid-cloud false alarms from 52.4% to 5.4%.',
    image: '/src/assets/images/project_solar_twin_1798439355794.jpg',
    imageAlt:
      'Industrial solar agricultural water pump station paired with a dark precision telemetry waveform monitor',
    technologies: [
      'Python',
      'Linear SVM',
      'Random Forest',
      'XGBoost',
      'Pandas',
      'NumPy',
      'Data Visualization',
    ],
    outcomes: [
      {
        label: 'Linear SVM Macro-F1',
        value: '0.825 → 0.882',
        detail: 'Gain from physics-informed features',
      },
      {
        label: 'False-Alarm Rate',
        value: '52.4% → 5.4%',
        detail: 'Reduction on rapid-cloud exact events',
      },
      {
        label: 'Telemetry Matrix',
        value: '1 Hz · 5 × 3',
        detail: '5 operating conditions, 3 weather profiles',
      },
    ],
    highlights: [
      'Built a Python digital-twin pipeline simulating 1 Hz sensor data across five operating conditions and three weather profiles for solar pump fault diagnosis.',
      'Developed a dashboard comparing Linear SVM, Random Forest, and XGBoost predictions using raw-signal and physics-informed features.',
      'Improved Linear SVM macro-F1 from 0.825 to 0.882 and reduced rapid-cloud exact-event false-alarm rate from 52.4% to 5.4%.',
      'Research paper currently under review.',
    ],
    githubUrl: 'https://github.com/UDY2613',
    caseStudy: {
      context:
        'Solar agricultural pumps operate under constantly shifting irradiance. Naive threshold or raw-signal classifiers routinely confuse sudden cloud cover with genuine mechanical or electrical faults, causing costly false alerts in the field.',
      approach:
        'Engineered a controllable digital-twin data generator in Python producing synchronized 1 Hz telemetry streams covering five operating states across three distinct weather profiles, enabling rigorous benchmarking of Linear SVM, Random Forest, and XGBoost models.',
      engineeringDetails: [
        'Structured reusable Pandas and NumPy feature-extraction pipelines incorporating physics-informed relationships rather than isolated raw sensor readings.',
        'Built comparative diagnostic visualizations to inspect telemetry traces alongside side-by-side model predictions and failure boundaries.',
        'Focused evaluation on macro-F1 across balanced fault classes and rapid-cloud exact-event false-alarm suppression to reflect real field reliability.',
      ],
      impact:
        'Physics-informed features raised Linear SVM macro-F1 from 0.825 to 0.882 while driving rapid-cloud false alarms down from 52.4% to 5.4%; associated research paper is under review.',
      architectureOverview:
        'Four-stage simulation and diagnostic pipeline designed to isolate weather-driven irradiance drops from genuine pump faults at 1 Hz resolution.',
      architecture: [
        {
          step: 'Stage 01',
          title: 'Digital-Twin Simulator',
          layer: 'Synthetic Telemetry',
          summary:
            'Generates synchronized 1 Hz time-series sensor streams spanning normal operation and fault regimes under varying irradiance.',
          components: ['5 operating conditions', '3 weather profiles', '1 Hz sampling rate'],
        },
        {
          step: 'Stage 02',
          title: 'Physics-Informed Features',
          layer: 'Signal Conditioning',
          summary:
            'Transforms raw readings into rolling ratios and domain-grounded indicators resilient to sudden cloud transients.',
          components: ['Pandas / NumPy pipeline', 'Windowed derivatives', 'Feature scaling'],
        },
        {
          step: 'Stage 03',
          title: 'Model Benchmark Suite',
          layer: 'Fault Classification',
          summary:
            'Trains and compares linear and tree-ensemble classifiers using macro-F1 and event-level false-alarm tracking.',
          components: ['Linear SVM', 'Random Forest', 'XGBoost'],
        },
        {
          step: 'Stage 04',
          title: 'Diagnostic Dashboard',
          layer: 'Telemetry Review',
          summary:
            'Surfaces sensor waveforms alongside side-by-side classifier predictions for engineering inspection.',
          components: ['Signal trace plots', 'Model comparison view', 'Event alert audit'],
        },
      ],
      codeSnippets: [
        {
          id: 'solar-features',
          title: 'Physics-Informed Feature Pipeline',
          language: 'Python',
          filename: 'features.py',
          caption:
            'Illustrative snippet showing how irradiance-normalized ratios and short rolling deltas separate cloud transients from persistent pump faults.',
          code: `import numpy as np
import pandas as pd

def build_physics_features(df: pd.DataFrame, window: int = 5) -> pd.DataFrame:
    out = df.copy()
    eps = 1e-6

    out["power_per_irradiance"] = out["power_w"] / (out["irradiance_wm2"] + eps)
    out["flow_per_power"] = out["flow_lpm"] / (out["power_w"] + eps)
    out["irradiance_delta"] = out["irradiance_wm2"].diff(window).fillna(0.0)
    out["flow_stability"] = (
        out["flow_lpm"].rolling(window, min_periods=1).std().fillna(0.0)
    )
    out["normalized_efficiency_z"] = (
        out["flow_per_power"] - out["flow_per_power"].rolling(window, min_periods=1).mean()
    ) / (out["flow_per_power"].rolling(window, min_periods=1).std().fillna(0.0) + eps)

    return out.replace([np.inf, -np.inf], np.nan).fillna(0.0)`,
        },
        {
          id: 'solar-svm-eval',
          title: 'Classifier Benchmarking & Event Evaluation',
          language: 'Python',
          filename: 'evaluate.py',
          caption:
            'Illustrative training and evaluation workflow comparing Linear SVM macro-F1 alongside rapid-cloud exact-event false-alarm rates.',
          code: `from sklearn.metrics import f1_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import LinearSVC

def evaluate_linear_svm(X_train, y_train, X_test, y_test, cloud_mask):
    model = make_pipeline(
        StandardScaler(),
        LinearSVC(class_weight="balanced", random_state=42),
    )
    model.fit(X_train, y_train)
    preds = model.predict(X_test)

    macro_f1 = f1_score(y_test, preds, average="macro")
    cloud_healthy = cloud_mask & (y_test == 0)
    false_alarms = (preds[cloud_healthy] != 0).sum()
    far_pct = 100.0 * false_alarms / max(int(cloud_healthy.sum()), 1)

    return {"macro_f1": round(macro_f1, 3), "rapid_cloud_far_pct": round(far_pct, 1)}`,
        },
      ],
      challenges: [
        {
          id: 'solar-cloud-false-alarms',
          title: 'Distinguishing rapid cloud cover from true pump faults',
          problem:
            'Sudden drops in solar irradiance temporarily reduce motor power and water flow, causing raw-signal classifiers to emit a 52.4% false-alarm rate on rapid-cloud exact events.',
          resolution:
            'Replaced isolated raw sensor thresholds with physics-informed ratio and rolling-window features expressing hydraulic output relative to available irradiance and short-term stability.',
          result:
            'Cut rapid-cloud exact-event false alarms from 52.4% down to 5.4%.',
        },
        {
          id: 'solar-linear-separability',
          title: 'Improving lightweight model accuracy across five operating conditions',
          problem:
            'Linear SVM struggled to cleanly separate subtle overlapping fault signatures when trained only on raw telemetry across three weather profiles.',
          resolution:
            'Standardized engineered features inside reproducible Scikit-Learn pipelines and benchmarked balanced class weighting against Random Forest and XGBoost.',
          result:
            'Raised Linear SVM macro-F1 from 0.825 to 0.882 across the evaluation matrix.',
        },
      ],
    },
  },
  {
    id: 'facial-recognition-access-control',
    number: '02',
    title: 'Facial Recognition Based Automated Access Control System',
    shortTitle: 'Facial Recognition Access Control System',
    subtitle: 'Embedded IoT computer vision with IEEE ICDT 2025 publication',
    category: 'Computer Vision · IoT',
    filterKey: 'cv',
    timeframe: 'Oct 2024–Dec 2024',
    summary:
      'Developed an IoT-based facial recognition system using ESP32-CAM and OpenCV for real-time identity verification, lowering latency by ~10–12%. Published at IEEE ICDT 2025.',
    image: '/src/assets/images/project_facial_access_1798439354196.jpg',
    imageAlt:
      'Macro view of a matte-black ESP32-CAM embedded IoT camera module mounted on an anodized aluminum test rig',
    technologies: ['Python', 'OpenCV', 'ESP32-CAM', 'Computer Vision', 'IoT'],
    outcomes: [
      {
        label: 'Response Latency',
        value: '−10% to 12%',
        detail: 'Achieved via image pipeline optimization',
      },
      {
        label: 'Edge Hardware',
        value: 'ESP32-CAM',
        detail: 'Embedded capture & IoT control',
      },
      {
        label: 'Publication',
        value: 'IEEE ICDT 2025',
        detail: 'Scopus-indexed conference paper',
      },
    ],
    highlights: [
      'Developed an IoT-based facial recognition system using ESP32-CAM and OpenCV for real-time identity verification and automated access control.',
      'Optimized image processing and feature extraction, reducing system response latency by approximately 10–12%.',
      'Evaluated system performance and deployment feasibility; research paper published at IEEE ICDT 2025.',
    ],
    githubUrl: 'https://github.com/UDY2613',
    caseStudy: {
      context:
        'Reliable physical access control on low-cost IoT hardware requires balancing recognition accuracy against tight processing and network latency constraints.',
      approach:
        'Paired an ESP32-CAM capture module with a Python and OpenCV computer-vision verification pipeline, iteratively profiling preprocessing and feature extraction to shorten end-to-end decision time.',
      engineeringDetails: [
        'Designed the image capture-to-verification workflow connecting ESP32-CAM frames with real-time OpenCV detection and recognition.',
        'Streamlined preprocessing and feature extraction operations to lower computational overhead per access event.',
        'Evaluated system performance and deployment feasibility in a peer-reviewed Scopus-indexed paper published at IEEE ICDT 2025.',
      ],
      impact:
        'Reduced end-to-end response latency by approximately 10–12% during identity verification and led to a Scopus-indexed publication at IEEE ICDT 2025.',
      architectureOverview:
        'Embedded edge-capture and computer-vision verification workflow balancing identity recognition fidelity with tight IoT response latency.',
      architecture: [
        {
          step: 'Stage 01',
          title: 'ESP32-CAM Capture',
          layer: 'Edge Hardware',
          summary:
            'Captures camera frames at the entry point and streams image payloads to the verification pipeline over the local network.',
          components: ['ESP32-CAM module', 'Frame capture', 'IoT interface'],
        },
        {
          step: 'Stage 02',
          title: 'Image Preprocessing',
          layer: 'Latency Optimization',
          summary:
            'Resizes frames, converts color channels once, and trims redundant per-frame computation before detection runs.',
          components: ['OpenCV resize', 'Grayscale pass', 'Frame filtering'],
        },
        {
          step: 'Stage 03',
          title: 'Detection & Verification',
          layer: 'Computer Vision',
          summary:
            'Extracts facial features and verifies identities in real time against enrolled reference encodings.',
          components: ['Feature extraction', 'Identity matching', 'Threshold decision'],
        },
        {
          step: 'Stage 04',
          title: 'Access Actuation',
          layer: 'IoT Response',
          summary:
            'Returns the verified access decision back to the controller for automated entry handling.',
          components: ['Grant / deny signal', 'Controller feedback', 'IEEE ICDT 2025'],
        },
      ],
      codeSnippets: [
        {
          id: 'cv-preprocess',
          title: 'Optimized Frame Preprocessing',
          language: 'Python',
          filename: 'preprocess.py',
          caption:
            'Illustrative OpenCV preprocessing step showing single-pass resizing and grayscale normalization to minimize per-frame detection cost.',
          code: `import cv2
import numpy as np

def prepare_frame(frame: np.ndarray, target_width: int = 480) -> tuple[np.ndarray, float]:
    height, width = frame.shape[:2]
    scale = target_width / float(width) if width > target_width else 1.0

    resized = (
        cv2.resize(frame, (target_width, int(height * scale)), interpolation=cv2.INTER_AREA)
        if scale < 1.0
        else frame
    )
    gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
    return cv2.equalizeHist(gray), scale`,
        },
        {
          id: 'cv-verify-loop',
          title: 'Single-Pass Detection & Feature Matching Guard',
          language: 'Python',
          filename: 'verify_pipeline.py',
          caption:
            'Illustrative verification step avoiding unnecessary feature extraction when no face region is detected in the incoming frame.',
          code: `import time

def process_access_frame(frame, detector, extractor, matcher):
    started = time.perf_counter()
    gray, _ = prepare_frame(frame)
    regions = detector(gray)
    if not regions:
        return {"decision": "idle", "latency_ms": round((time.perf_counter() - started) * 1000, 1)}

    primary = max(regions, key=lambda box: box[2] * box[3])
    authorized = matcher.verify(extractor(gray, primary))
    return {"decision": "grant" if authorized else "deny", "latency_ms": round((time.perf_counter() - started) * 1000, 1)}`,
        },
      ],
      challenges: [
        {
          id: 'cv-latency-budget',
          title: 'Trimming per-frame latency in real-time identity verification',
          problem:
            'Running full-resolution color preprocessing and redundant feature extraction on every streamed ESP32-CAM frame slowed down entry response times.',
          resolution:
            'Streamlined the OpenCV pipeline with single-pass resizing, grayscale reuse, and gated extraction so matching executes only when a valid face region is detected.',
          result:
            'Reduced overall system response latency by approximately 10–12%.',
        },
        {
          id: 'cv-lighting-consistency',
          title: 'Maintaining reliable recognition across varying entry lighting',
          problem:
            'Compact embedded camera modules experience noticeable exposure shifts between shaded and bright doorway conditions.',
          resolution:
            'Applied lightweight histogram normalization prior to detection and evaluated deployment feasibility systematically for IEEE ICDT 2025.',
          result:
            'Published a peer-reviewed Scopus-indexed paper at IEEE ICDT 2025.',
        },
      ],
    },
  },
  {
    id: 'vnit-siemens-automation',
    number: '03',
    title: 'Industrial Automation – VNIT Siemens CoE',
    shortTitle: 'Industrial Automation – VNIT Siemens CoE',
    subtitle: 'PLC sensor integration & Siemens Cloud monitoring',
    category: 'Internship · Industrial IoT',
    filterKey: 'iot',
    timeframe: 'May 2025–Jun 2025',
    summary:
      'Integrated PLC-generated sensor data with Siemens Cloud over industrial communication protocols, enabling real-time monitoring of 8–10 parameters through Python dashboards.',
    image: '/src/assets/images/project_siemens_automation_1798439355103.jpg',
    imageAlt:
      'Industrial PLC automation control cabinet with neatly routed wiring and compact Ethernet modules',
    technologies: [
      'Python',
      'Siemens Cloud',
      'Industrial Communication Protocols',
      'SolidWorks',
      'AutoCAD',
    ],
    outcomes: [
      {
        label: 'Parameters Monitored',
        value: '8–10 Live',
        detail: 'Real-time operational telemetry streams',
      },
      {
        label: 'Duration',
        value: 'May–Jun 2025',
        detail: 'VNIT Siemens Centre of Excellence',
      },
      {
        label: 'Integration Scope',
        value: 'PLC → Cloud',
        detail: 'Simulation, SolidWorks & AutoCAD',
      },
    ],
    highlights: [
      'Integrated PLC-generated sensor data with Siemens Cloud using industrial communication protocols, enabling real-time monitoring of 8–10 parameters.',
      'Developed Python dashboards for industrial data visualization, system monitoring, and fault identification.',
      'Simulated and validated automation systems using SolidWorks and AutoCAD.',
    ],
    githubUrl: 'https://github.com/UDY2613',
    caseStudy: {
      context:
        'Completed as an Advanced Automation and Digital Integration Intern at the VNIT Siemens Centre of Excellence (May 2025–Jun 2025), bridging shop-floor PLC data acquisition with cloud-hosted observability.',
      approach:
        'Connected PLC sensor outputs over industrial communication protocols to Siemens Cloud and built clean Python dashboards to surface operational trends and anomaly indicators for engineering review.',
      engineeringDetails: [
        'Mapped 8–10 continuous operational parameters from control-layer hardware into structured cloud monitoring streams.',
        'Created Python visualization views to inspect telemetry trends and highlight deviations indicative of equipment faults.',
        'Simulated and validated automation systems using SolidWorks and AutoCAD.',
      ],
      impact:
        'Delivered practical, real-time visibility into industrial operating parameters and strengthened hands-on experience integrating physical automation hardware with software monitoring layers.',
      architectureOverview:
        'End-to-end industrial telemetry flow connecting shop-floor PLC hardware to Siemens Cloud observability and Python diagnostic visualization views.',
      architecture: [
        {
          step: 'Stage 01',
          title: 'Industrial Control Layer',
          layer: 'PLC Acquisition',
          summary:
            'Collects live discrete and analog sensor signals from automation equipment across key operational variables.',
          components: ['PLC sensor tags', '8–10 parameters', 'Control simulation'],
        },
        {
          step: 'Stage 02',
          title: 'Communication Gateway',
          layer: 'Protocol Bridge',
          summary:
            'Maps controller registers onto structured payloads transmitted securely through industrial communication protocols.',
          components: ['Industrial protocols', 'Tag mapping', 'Data validation'],
        },
        {
          step: 'Stage 03',
          title: 'Siemens Cloud Layer',
          layer: 'Cloud Ingestion',
          summary:
            'Aggregates incoming operational telemetry in Siemens Cloud for centralized storage and remote visibility.',
          components: ['Siemens Cloud', 'Time-series feeds', 'Asset monitoring'],
        },
        {
          step: 'Stage 04',
          title: 'Python Dashboards',
          layer: 'Monitoring & Faults',
          summary:
            'Visualizes live parameter behavior and flags threshold deviations for timely fault identification.',
          components: ['Python visualizations', 'Trend inspection', 'SolidWorks / AutoCAD'],
        },
      ],
      codeSnippets: [
        {
          id: 'siemens-normalize',
          title: 'Telemetry Normalization & Bounds Check',
          language: 'Python',
          filename: 'telemetry_monitor.py',
          caption:
            'Illustrative helper demonstrating how incoming PLC parameter snapshots are normalized and inspected for out-of-range conditions before dashboard rendering.',
          code: `from dataclasses import dataclass
from typing import Dict, List

@dataclass(frozen=True)
class ParameterSpec:
    unit: str
    low: float
    high: float

def evaluate_snapshot(readings: Dict[str, float], specs: Dict[str, ParameterSpec]) -> List[Dict[str, object]]:
    report = []
    for tag, spec in specs.items():
        if tag not in readings:
            report.append({"tag": tag, "state": "missing", "value": None})
            continue
        value = float(readings[tag])
        report.append({
            "tag": tag,
            "value": round(value, 2),
            "unit": spec.unit,
            "state": "normal" if spec.low <= value <= spec.high else "attention",
        })
    return report`,
        },
      ],
      challenges: [
        {
          id: 'siemens-parameter-mapping',
          title: 'Synchronizing heterogeneous PLC tags with Siemens Cloud',
          problem:
            'Industrial automation signals vary in units, update intervals, and register naming, making raw controller feeds difficult to interpret directly inside dashboards.',
          resolution:
            'Standardized tag definitions and unit normalization across 8–10 operational parameters before ingestion and Python visualization, pairing software validation with CAD simulation.',
          result:
            'Achieved consistent, real-time monitoring of 8–10 operational parameters to support fault identification.',
        },
      ],
    },
  },
];

export const EXPERIENCE = [
  {
    role: 'Advanced Automation and Digital Integration Intern',
    organization: 'VNIT Siemens CoE',
    duration: 'May 2025–Jun 2025',
    location: 'Nagpur, India',
    summary:
      'Bridged industrial control hardware and cloud-based software monitoring across PLC pipelines, automation simulation, and Python diagnostic dashboards.',
    responsibilities: [
      'Integrated PLC-generated sensor data with Siemens Cloud using industrial communication protocols, enabling real-time monitoring of 8–10 parameters.',
      'Developed Python dashboards for industrial data visualization, system monitoring, and fault identification.',
      'Simulated and validated automation systems using SolidWorks and AutoCAD.',
    ],
    stack: [
      'Python',
      'Siemens Cloud',
      'Industrial Communication Protocols',
      'SolidWorks',
      'AutoCAD',
    ],
  },
];

export const PUBLICATIONS = [
  {
    index: '01',
    status: 'Published',
    badge: 'Scopus-indexed IEEE Conference Paper',
    title:
      'Facial Recognition Based Automated Access Control System',
    venue: 'International Conference on Disruptive Technologies (IEEE ICDT 2025)',
    url: 'https://ieeexplore.ieee.org/document/10986602',
    year: '2025',
    note: 'Presents the ESP32-CAM and OpenCV IoT access-control architecture, optimization of image processing and feature extraction (~10–12% latency reduction), and deployment feasibility evaluation.',
  },
  {
    index: '02',
    status: 'Under Review',
    badge: 'Peer Review in Progress',
    title:
      'AI-Based Fault Diagnosis in Solar Agricultural Pumps through Digital Twin',
    venue: 'Journal of Reliable Intelligent Environments (Manuscript under review)',
    year: '2026',
    note: 'Investigates physics-informed feature engineering on 1 Hz digital-twin pump telemetry, improving Linear SVM macro-F1 from 0.825 to 0.882 and reducing rapid-cloud exact-event false alarms from 52.4% to 5.4%.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    description: 'Languages for full-stack software, ML pipelines, and relational querying.',
    items: ['Python', 'JavaScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    description: 'Component-driven responsive web applications.',
    items: ['React.js', 'Responsive Web Design'],
  },
  {
    id: 'backend',
    name: 'Backend',
    description: 'MERN server-side runtimes, routing, and API design.',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Web APIs'],
  },
  {
    id: 'databases',
    name: 'Databases',
    description: 'Document and relational database modeling and querying.',
    items: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    id: 'ai-ml',
    name: 'AI / ML',
    description: 'Computer vision, feature engineering, and classical/deep learning.',
    items: ['OpenCV', 'YOLOv8', 'Pandas', 'NumPy', 'Scikit-learn', 'PyTorch'],
  },
  {
    id: 'cloud-tools',
    name: 'Cloud & Tools',
    description: 'Cloud platforms, developer tooling, embedded & industrial IoT.',
    items: [
      'Git',
      'GitHub',
      'AWS',
      'Google Cloud Platform',
      'Linux',
      'Arduino IDE',
      'Siemens Cloud',
    ],
  },
  {
    id: 'fundamentals',
    name: 'Computer Science Fundamentals',
    description: 'Core theory reinforced by coursework and GATE 2026 qualification.',
    items: [
      'Data Structures and Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Machine Learning',
      'Deep Learning',
    ],
  },
];

export const LEADERSHIP = [
  {
    role: 'Chairperson',
    organization: 'IEEE CIS Student Branch Chapter',
    period: 'Oct 2025–Jul 2026',
    highlights: [
      'Led a 25-member team and organized 5+ AI/ML technical events with 100+ participants.',
    ],
  },
  {
    role: 'Sergeant at Arms',
    organization: "Raisoni Institute's Brio Toastmasters Club",
    period: 'Jan 2025–Dec 2025',
    highlights: [
      'Received Excellence in Logistics Award (2025).',
      'Secured 2nd place in the Division-Level International Speech Contest.',
    ],
  },
];

export const CERTIFICATIONS = [
  {name: 'Python', issuer: 'IIT Bombay (Spoken Tutorial)', date: 'Nov 2025'},
  {name: 'C and C++', issuer: 'IIT Bombay (Spoken Tutorial)', date: 'Jan 2025'},
  {name: 'RDBMS', issuer: 'IIT Bombay (Spoken Tutorial)', date: 'Jun 2025'},
  {name: 'Cyber Security Essentials', issuer: 'Cisco', date: 'Jan–Apr 2026'},
  {name: 'The Joy of Computing using Python', issuer: 'IIT Madras (NPTEL)', date: 'Jan–Apr 2024'},
];
