import { TerminusOptions } from '@godaddy/terminus';
import { DependencyContainer } from 'tsyringe';

export const getTerminusOptions = (container: DependencyContainer): TerminusOptions => {
  const stubHealthcheck = async (): Promise<void> => Promise.resolve();

  return {
    healthChecks: { '/liveness': stubHealthcheck },
    onSignal: container.resolve('onSignal'),
  };
};
