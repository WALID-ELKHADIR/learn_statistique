/** Point d'entrée : rend une visualisation à partir d'une VizSpec du contenu. */
import { Component, type ReactNode } from 'react'
import type { VizSpec } from '../../content/types'
import { Rich } from '../ui/Rich'
import { DistributionExplorer, HypothesisVisualizer, NormalExplorer } from './Continuous'
import { BarChart, BoxPlot, CumulativeCurve, DescriptiveExplorer, DispersionCompare, Histogram, PieChart } from './Descriptive'
import { DiscreteLaw, Venn } from './Probability'
import { BiasSimulator, CiVisualizer, CltSimulator, Likelihood } from './Sampling'

/* eslint-disable @typescript-eslint/no-explicit-any */
const registry: Record<VizSpec['id'], (p: any) => ReactNode> = {
  'normal-explorer': () => <NormalExplorer />,
  'clt-simulator': () => <CltSimulator />,
  'ci-visualizer': (p) => <CiVisualizer {...p} />,
  'hypothesis-visualizer': (p) => <HypothesisVisualizer {...p} />,
  'distribution-explorer': (p) => <DistributionExplorer {...p} />,
  'descriptive-explorer': (p) => <DescriptiveExplorer {...p} />,
  'bar-chart': (p) => <BarChart {...p} />,
  'pie-chart': (p) => <PieChart {...p} />,
  histogram: (p) => <Histogram {...p} />,
  'cumulative-curve': (p) => <CumulativeCurve {...p} />,
  'box-plot': (p) => <BoxPlot {...p} />,
  'dispersion-compare': (p) => <DispersionCompare {...p} />,
  'discrete-law': (p) => <DiscreteLaw {...p} />,
  'bias-simulator': () => <BiasSimulator />,
  venn: () => <Venn />,
  likelihood: () => <Likelihood />,
}

class Boundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false }
  static getDerivedStateFromError() {
    return { error: true }
  }
  render() {
    return this.state.error ? <p className="small muted">Cette visualisation n’a pas pu s’afficher avec ces paramètres.</p> : this.props.children
  }
}

export function Viz({ spec, bare }: { spec: VizSpec; bare?: boolean }) {
  const render = registry[spec.id]
  const body = <Boundary>{render ? render(spec.props ?? {}) : <p>Visualisation inconnue : {spec.id}</p>}</Boundary>
  if (bare) return body
  return (
    <figure className="viz" style={{ margin: 0 }}>
      {body}
      {spec.caption && (
        <figcaption className="caption">
          <Rich md={spec.caption} />
        </figcaption>
      )}
    </figure>
  )
}
