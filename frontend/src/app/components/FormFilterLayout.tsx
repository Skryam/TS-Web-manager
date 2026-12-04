import React from 'react';
import { Card, Form } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { FormProvider, UseFormReturn } from 'react-hook-form';

interface FormFilterLayoutProps {
  title: string;
  providerMethods: UseFormReturn<any>;
  onSubmit: (data: any) => void | Promise<unknown>;
  children: React.ReactNode;
}

export const FormFilterLayout = ({
  title,
  providerMethods,
  onSubmit,
  children,
}: FormFilterLayoutProps) => {
  const { t } = useTranslation();

  return (
    <Card className="shadow-sm mb-4 border-0">
      <Card.Body className="p-4 bg-light rounded">
        <h5 className="mb-3 text-secondary">{t(title)}</h5>

        <FormProvider {...providerMethods}>
          <Form onSubmit={providerMethods.handleSubmit(onSubmit)}>
            <div className="row g-3">{children}</div>
          </Form>
        </FormProvider>
      </Card.Body>
    </Card>
  );
};