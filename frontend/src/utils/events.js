import { scrollToId } from './scroll';

export const SELECT_SERVICE_EVENT = 'frizon:select-service';

// Chamado pelos cards de serviço: pré-seleciona o serviço no formulário e rola até ele.
export function selectServiceAndScroll(serviceId) {
  window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: serviceId }));
  scrollToId('agendar');
}
