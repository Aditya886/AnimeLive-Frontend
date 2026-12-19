import React from 'react';
import styled from 'styled-components';
import type {
  AuthorizedProviderDefinition,
  ProviderHealthRecord,
} from './lib/multiProviderFailover';

interface ProviderHealthPanelProps {
  providers: AuthorizedProviderDefinition[];
  health: ProviderHealthRecord[];
  activeProviderId?: string | null;
}

const Panel = styled.details`
  margin-top: 8px;
  border-radius: 10px;
  border: 1px solid rgba(124, 179, 225, 0.18);
  background: rgba(11, 15, 23, 0.72);
  padding: 6px 12px;
  font-size: 12px;
  color: #cbd5e1;

  summary {
    cursor: pointer;
    color: #7cb3e1;
    font-weight: 600;
    user-select: none;
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 8px;
  margin-top: 8px;
`;

const Card = styled.div<{ $active?: boolean }>`
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid
    ${({ $active }) =>
      $active ? 'rgba(124, 179, 225, 0.7)' : 'rgba(148, 163, 184, 0.15)'};
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
`;

const Badge = styled.span<{ $tone: 'ok' | 'warn' | 'muted' }>`
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  padding: 2px 6px;
  border-radius: 999px;
  background: ${({ $tone }) =>
    $tone === 'ok'
      ? 'rgba(34, 197, 94, 0.16)'
      : $tone === 'warn'
        ? 'rgba(245, 158, 11, 0.16)'
        : 'rgba(148, 163, 184, 0.16)'};
  color: ${({ $tone }) =>
    $tone === 'ok' ? '#86efac' : $tone === 'warn' ? '#fcd34d' : '#94a3b8'};
`;

export const ProviderHealthPanel: React.FC<ProviderHealthPanelProps> = ({
  providers,
  health,
  activeProviderId,
}) => {
  if (!providers || providers.length === 0) return null;
  const healthMap = new Map(health.map((h) => [h.providerId, h]));

  return (
    <Panel aria-label='Provider health diagnostics'>
      <summary>
        <span>Provider Diagnostics</span>
        <span>
          {providers.filter((p) => p.authorizationStatus === 'authorized').length}/
          {providers.length} authorized
        </span>
      </summary>
      <Grid>
        {providers.map((p) => {
          const rec = healthMap.get(p.id);
          const isAuth = p.authorizationStatus === 'authorized';
          const stateLabel = !isAuth
            ? p.authorizationStatus
            : rec?.state ?? 'available';
          const tone =
            isAuth && stateLabel === 'available'
              ? 'ok'
              : rec?.state === 'cooldown'
                ? 'warn'
                : 'muted';
          return (
            <Card key={p.id} $active={activeProviderId === p.id}>
              <Row>
                <strong>{p.name}</strong>
                <Badge $tone={tone}>{stateLabel}</Badge>
              </Row>
              <div style={{ marginTop: 4, fontSize: 11, color: '#94a3b8' }}>
                Priority #{p.priority} · {p.supportedFormats.join(', ').toUpperCase()}
                {rec && rec.failureCount > 0 ? ` · Failures: ${rec.failureCount}` : ''}
              </div>
            </Card>
          );
        })}
      </Grid>
    </Panel>
  );
};
