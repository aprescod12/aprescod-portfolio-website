import Image from "next/image";
import type { ProjectFigure } from "@/lib/projects";

const modelResults = [
  { model: "Majority baseline", validation: "0.5000", holdout: "0.5000" },
  { model: "HOG + RBF SVM", validation: "0.8685", holdout: "0.8875" },
  { model: "Improved custom CNN", validation: "0.7638", holdout: "0.8305" },
  { model: "Fusion logistic regression", validation: "0.8907", holdout: "0.8939" },
  { model: "PCA-128 + logistic regression", validation: "0.8825", holdout: "0.8973" },
  { model: "PCA-128 + MLP", validation: "0.8883", holdout: "0.8911" },
  { model: "Partially fine-tuned ResNet18", validation: "0.8822", holdout: "0.9231", best: true },
];

const operatingPoints = [
  {
    model: "Partially fine-tuned ResNet18",
    tn: 42, fp: 24, fn: 3, tp: 51,
    sensitivity: "94.4%", specificity: "63.6%", accuracy: "77.5%", f2: "0.8763",
  },
  {
    model: "Fusion logistic regression",
    tn: 49, fp: 17, fn: 5, tp: 49,
    sensitivity: "90.7%", specificity: "74.2%", accuracy: "81.7%", f2: "0.8688",
  },
];

const figures: ProjectFigure[] = [
  {
    src: "/projects/acl-mri/holdout-roc.png",
    alt: "Holdout ROC curves for HOG SVM, improved CNN, feature-fusion logistic regression, PCA-128 logistic regression, PCA-128 MLP, and fine-tuned ResNet18, with a chance diagonal.",
    width: 889,
    height: 690,
    caption: "Original notebook output · ROC curves on the 120-exam holdout. ROC-AUC measures ranking discrimination, not classification accuracy.",
  },
  {
    src: "/projects/acl-mri/holdout-confidence.png",
    alt: "Holdout ROC-AUC estimates with 95 percent bootstrap confidence intervals for the seven candidate models.",
    width: 989,
    height: 590,
    caption: "Original notebook output · 2,000 stratified bootstrap resamples. Overlapping intervals do not establish statistical superiority.",
  },
];

function ResultFigure({ figure }: { figure: ProjectFigure }) {
  return (
    <figure className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 sm:p-3">
      <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height}
        sizes="(max-width: 1024px) 100vw, 560px" className="h-auto w-full rounded-xl" />
      <figcaption className="px-2 pt-3 pb-1 text-xs leading-relaxed text-zinc-400">{figure.caption}</figcaption>
    </figure>
  );
}

export function AclMriHighlights() {
  const metrics = [
    { value: "0.9231", label: "Holdout ROC-AUC", detail: "95% CI 0.8653–0.9689" },
    { value: "120", label: "Holdout examinations", detail: "54 ACL-positive / 66 negative" },
    { value: "94.4%", label: "Sensitivity", detail: "51 of 54 tears detected" },
    { value: "63.6%", label: "Specificity", detail: "42 of 66 negatives identified" },
  ];

  return (
    <section className="mt-8" aria-labelledby="acl-highlights-heading">
      <h2 id="acl-highlights-heading" className="text-xs font-medium uppercase tracking-wider text-blue-300">Results at a glance</h2>
      <dl className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map(({value, label, detail}) => (
          <div key={label} className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
            <dt className="text-xs font-medium leading-relaxed text-zinc-400">{label}</dt>
            <dd className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-white sm:text-3xl">{value}</dd>
            <dd className="mt-1 text-xs leading-relaxed text-zinc-400">{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs leading-relaxed text-zinc-400">
        Results for the partially fine-tuned ResNet18. Sensitivity and specificity use the F2-maximizing threshold selected on internal validation and locked before holdout evaluation.
      </p>
    </section>
  );
}

function OperatingPoint({ point }: { point: (typeof operatingPoints)[number] }) {
  return (
    <article className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
      <h3 className="text-base font-semibold text-white">{point.model}</h3>
      <table className="mt-4 w-full table-fixed border-separate border-spacing-1 text-center text-xs sm:text-sm">
        <caption className="sr-only">Holdout confusion matrix for {point.model}; rows show actual labels and columns show predicted labels.</caption>
        <thead>
          <tr>
            <th scope="col" className="text-left font-normal text-zinc-400">Actual ↓<br />Predicted →</th>
            <th scope="col" className="font-medium text-zinc-300">No tear</th>
            <th scope="col" className="font-medium text-zinc-300">Tear</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" className="text-left font-medium text-zinc-300">No tear</th>
            <td className="rounded-lg bg-blue-400/15 py-3 text-blue-300"><span className="block text-lg font-semibold tabular-nums">{point.tn}</span>TN</td>
            <td className="rounded-lg bg-amber-400/10 py-3 text-zinc-300"><span className="block text-lg font-semibold tabular-nums">{point.fp}</span>FP</td>
          </tr>
          <tr>
            <th scope="row" className="text-left font-medium text-zinc-300">Tear</th>
            <td className="rounded-lg bg-amber-400/10 py-3 text-zinc-300"><span className="block text-lg font-semibold tabular-nums">{point.fn}</span>FN</td>
            <td className="rounded-lg bg-blue-400/15 py-3 text-blue-300"><span className="block text-lg font-semibold tabular-nums">{point.tp}</span>TP</td>
          </tr>
        </tbody>
      </table>
      <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 text-sm">
        {[["Sensitivity", point.sensitivity], ["Specificity", point.specificity], ["Accuracy", point.accuracy], ["F2 score", point.f2]].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-zinc-400">{label}</dt>
            <dd className="mt-1 font-medium tabular-nums text-white">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function AclMriEvaluation({ availabilityNote }: { availabilityNote?: string }) {
  return (
    <section className="mt-12 space-y-8" aria-labelledby="acl-evaluation-heading">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-blue-300">Final evaluation</p>
        <h2 id="acl-evaluation-heading" className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Discrimination is only part of the result
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          The partially fine-tuned ResNet18 achieved the highest holdout ROC-AUC among the seven candidates. Feature-fusion logistic regression had the highest internal validation ROC-AUC. The holdout AUC intervals for fine-tuned ResNet18 (0.8653–0.9689) and fusion LR (0.8277–0.9484) overlap, so the observed difference should not be presented as established superiority.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-5">
        <table className="w-full table-fixed text-left text-xs sm:text-sm">
          <caption className="mb-4 text-left text-sm font-semibold text-white">Model comparison · ROC-AUC</caption>
          <thead className="border-b border-white/10 text-zinc-400">
            <tr>
              <th scope="col" className="w-1/2 p-2 font-medium">Model</th>
              <th scope="col" className="p-2 text-right font-medium">Validation</th>
              <th scope="col" className="p-2 text-right font-medium">Holdout</th>
            </tr>
          </thead>
          <tbody>
            {modelResults.map((row) => (
              <tr key={row.model} className={row.best ? "bg-blue-400/10" : "border-b border-white/10 last:border-0"}>
                <th scope="row" className="break-words p-2 font-medium leading-relaxed text-zinc-200">{row.model}</th>
                <td className="p-2 text-right tabular-nums text-zinc-300">{row.validation}</td>
                <td className={`p-2 text-right tabular-nums ${row.best ? "font-semibold text-blue-300" : "text-zinc-300"}`}>{row.holdout}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        {figures.map((figure) => <ResultFigure key={figure.src} figure={figure} />)}
      </div>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-8" aria-labelledby="acl-threshold-heading">
        <p className="text-xs font-medium uppercase tracking-wider text-blue-300">Threshold selection</p>
        <h3 id="acl-threshold-heading" className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
          Why a ROC-AUC of 0.9231 was not enough
        </h3>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          At the default threshold of 0.5, fine-tuned ResNet18 predicted every holdout exam as negative (0% sensitivity), despite ranking positive exams above negatives well overall. We selected thresholds by maximizing F2 on internal validation, weighting recall more heavily than precision, and locked them before evaluating the holdout. The selected ResNet18 threshold was approximately 0.000175. Such a low threshold and the observed score distribution highlight why the raw sigmoid scores should not be interpreted as calibrated probabilities.
        </p>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {operatingPoints.map((point) => <OperatingPoint key={point.model} point={point} />)}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-zinc-300">
          At their respective validation-selected thresholds, ResNet18 missed three tears versus five for fusion LR, but produced 24 false positives versus 17. The simpler fusion model had higher specificity and accuracy. The appropriate operating point depends on the relative consequences of missed cases and false alarms; this study does not establish a clinical operating point.
        </p>
      </section>

      <section aria-labelledby="acl-lessons-heading">
        <p className="text-xs font-medium uppercase tracking-wider text-blue-300">Lessons learned</p>
        <h3 id="acl-lessons-heading" className="mt-2 text-xl font-semibold tracking-tight text-white">What the experiments taught us</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["Representation before complexity", "Handcrafted and pretrained features remained competitive with more flexible neural networks."],
            ["Generalization over training fit", "PCA, ablation studies, and validation-selected checkpoints exposed the limits of increasing feature dimension and model capacity."],
            ["Evaluate the actual decision", "Class imbalance, threshold choice, and score calibration matter in addition to discrimination."],
          ].map(([title, body]) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
              <h4 className="font-semibold text-white">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6" aria-labelledby="acl-resources-heading">
        <h3 id="acl-resources-heading" className="text-lg font-semibold text-white">Research sources and reproducibility</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          This research used data provided by the Stanford Center for Artificial Intelligence in Medicine and Imaging (AIMI), accessed through the MRNet dataset on Redivis. The figures reproduce aggregate outputs from the course project; individual MRI slices, dataset files, and examination identifiers are not redistributed.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <a className="rounded-full border border-white/10 px-4 py-2 text-blue-300 hover:bg-blue-400/10" href="https://stanford.redivis.com/datasets/4a2c-4cpkzrn2c" target="_blank" rel="noreferrer">MRNet dataset ↗</a>
          <a className="rounded-full border border-white/10 px-4 py-2 text-blue-300 hover:bg-blue-400/10" href="https://stanfordmlgroup.github.io/competitions/mrnet/" target="_blank" rel="noreferrer">Stanford MRNet study ↗</a>
          <a className="rounded-full border border-white/10 px-4 py-2 text-blue-300 hover:bg-blue-400/10" href="https://aimi.stanford.edu/data" target="_blank" rel="noreferrer">Stanford AIMI data ↗</a>
        </div>
        {availabilityNote ? <p className="mt-4 text-xs leading-relaxed text-zinc-400">{availabilityNote}</p> : null}
      </section>
    </section>
  );
}
