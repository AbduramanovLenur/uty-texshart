import { Component, type ReactNode } from 'react';
import { Button, Result } from 'antd';

import { i18n } from '../../config/i18n/i18n';

interface IProps {
  children: ReactNode;
}

interface IState {
  hasError: boolean;
}

class ErrorBoundary extends Component<IProps, IState> {
  constructor(props: IProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): IState {
    return { hasError: true };
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Result
          status='error'
          title={i18n.t('errorBoundary.title')}
          subTitle={i18n.t('errorBoundary.subTitle')}
          extra={
            <Button type='primary' onClick={this.handleReload}>
              {i18n.t('errorBoundary.reload')}
            </Button>
          }
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
