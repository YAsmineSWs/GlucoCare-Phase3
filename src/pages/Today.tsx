import { CalendarCheck, Clock, Droplet, FileText, Syringe } from 'lucide-react';
import { Badge, Button, Card } from '../components/UI';
import { GlucoseTrend } from '../components/GlucoseTrend';
import type { Dose, Reading } from '../lib/types';

type Props = {
  doses: Dose[];
  readings: Reading[];
  format: (date: string) => string;
  go: (screen: string) => void;
  record: (dose: Dose) => void;
};

export function Today({ doses, readings, format, go, record }: Props) {
  const latest = readings[0];
  const completed = doses.filter(dose => dose.status === 'Taken').length;
  const remaining = doses.length - completed;
  const next = doses.find(dose => dose.status !== 'Taken');

  const progress = (
    <div className="progress-track" role="progressbar" aria-label="Scheduled injections recorded"
      aria-valuemin={0} aria-valuemax={doses.length || 1} aria-valuenow={completed}
      aria-valuetext={`${completed} of ${doses.length} recorded`}>
      <span style={{ width: `${doses.length ? completed / doses.length * 100 : 0}%` }} />
    </div>
  );

  return (
    <div className="today-dashboard">
      <header className="today-hero">
        <p className="small-label">Today · Fictional scenario</p>
        <h1>Welcome, Alex</h1>
        {progress}
        <p>{completed} of {doses.length} scheduled injections recorded</p>
      </header>

      <div className="dashboard-overview">
        <Card className="overview-card glucose-overview">
          <h2><Droplet size={19} aria-hidden="true" /> Latest glucose</h2>
          {latest ? <>
            <p className="overview-value">{latest.value} <small>mmol/L</small></p>
            <p className="small-label"><time dateTime={latest.date}>{format(latest.date)}</time></p>
            <GlucoseTrend readings={readings} compact />
          </> : <p>No readings yet.</p>}
        </Card>
        <Card className="overview-card schedule-overview">
          <h2><CalendarCheck size={19} aria-hidden="true" /> Scheduled injections</h2>
          <p className="overview-value">{completed}/{doses.length}</p>
          <p className="small-label">{completed} completed · {remaining} remaining</p>
          <div aria-hidden="true">{progress}</div>
        </Card>
      </div>

      <section aria-labelledby="quick-actions">
        <h2 id="quick-actions">Quick actions</h2>
        <div className="dashboard-actions">
          <button type="button" onClick={() => next ? record(next) : go('schedule')}>
            <Syringe size={23} aria-hidden="true" /> {next ? 'Record Insulin' : 'View Schedule'}
          </button>
          <button type="button" onClick={() => go('glucose')}>
            <Droplet size={23} aria-hidden="true" /> Log Glucose
          </button>
          <button type="button" onClick={() => go('reports')}>
            <FileText size={23} aria-hidden="true" /> Doctor Summary
          </button>
        </div>
      </section>

      <section aria-labelledby="next-injection">
        <h2 id="next-injection">Next scheduled injection</h2>
        <Card className="dashboard-injection">
          {next ? <>
            <div className="card-top">
              <p className="scheduled-time"><Clock size={18} aria-hidden="true" /> {next.time}</p>
              <Badge status={next.status} />
            </div>
            <p>{next.name} · <strong>{next.units} units</strong></p>
            <Button onClick={() => record(next)}>Review and record injection</Button>
          </> : <>
            <p>All scheduled injections are recorded.</p>
            <Button secondary onClick={() => go('insulin-history')}>View Insulin History</Button>
          </>}
        </Card>
      </section>

    </div>
  );
}
