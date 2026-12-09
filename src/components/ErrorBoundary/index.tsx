import { Component, type ErrorInfo, type ReactNode } from 'react'
import { logger } from '../../services/logger'
import {
  ActionsRow,
  Badge,
  Description,
  FallbackCard,
  FallbackWrapper,
  PrimaryButton,
  SecondaryButton,
  Title,
} from './styles'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  }

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    logger.error('Erro inesperado na renderização da interface', error, {
      scope: 'ErrorBoundary',
      componentStack: errorInfo.componentStack,
    })
  }

  private handleReload = (): void => {
    window.location.reload()
  }

  private handleGoHome = (): void => {
    this.setState({ hasError: false })
    window.location.assign('/')
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <FallbackWrapper role="alert">
          <FallbackCard>
            <Badge>Algo deu errado</Badge>
            <Title>Ops! Tivemos um imprevisto</Title>
            <Description>
              Encontramos um erro inesperado ao exibir esta página. Você pode tentar recarregar ou
              voltar para a página inicial da Hoster.
            </Description>
            <ActionsRow>
              <PrimaryButton type="button" onClick={this.handleReload}>
                Recarregar página
              </PrimaryButton>
              <SecondaryButton type="button" onClick={this.handleGoHome}>
                Voltar para a Home
              </SecondaryButton>
            </ActionsRow>
          </FallbackCard>
        </FallbackWrapper>
      )
    }

    return this.props.children
  }
}
