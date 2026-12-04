import { useQuery } from '@apollo/client/react';
import { Link } from 'react-router-dom';
import { Badge } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

import { formatDate } from '../../../utils/formatDate';
import { GET_TASK_BY_ID } from '../../../graphql/queries/tasks';
import { useValidatedRoute } from '../../../hooks/useValidatedRoute';
import { QueryResult } from '../../components/QueryResult';

export default function ViewTask() {
  const { t } = useTranslation();
  const { id, isValid } = useValidatedRoute();

  const { error, data, loading } = useQuery(GET_TASK_BY_ID, {
    variables: { id: id! },
    skip: !isValid,
  });

  const task = data?.getTask;

  return (
    <QueryResult loading={loading} error={error} data={data?.getTask} redirectPath='/tasks'>
      {task && (
        <>
          <h2 className="display-4 fw-bold mt-4">{task.name}</h2>

          <div className="row mt-5 p-5 shadow bg-white">
            <div className="col-12 col-md-8 order-2 order-md-1">
              <p className="lead fw-normal mb-4 text-break">{task.description}</p>
            </div>

            <div className="col-12 col-md-4 border-start px-3 order-1 order-md-2 mb-3 mb-md-0">
              <div className="mb-2">
                <Badge bg="danger" className="me-1 text-white">
                  {task.status.name}
                </Badge>

                {task.labels?.map((label) => (
                  <Badge key={label.name} bg="info" className="me-1 text-white">
                    {label.name}
                  </Badge>
                ))}
              </div>

              <div className="d-flex flex-wrap mb-3">
                <span className="text-muted me-2">{t('views.tasks.view.creator')}:</span>
                <span>{`${task.creator.firstName} ${task.creator.lastName}`}</span>
              </div>

              <div className="d-flex flex-wrap mb-3">
                <span className="text-muted me-2">{t('views.tasks.view.executor')}:</span>
                <span>
                  {task.executor?.firstName
                    ? `${task.executor.firstName} ${task.executor.lastName}`
                    : '—'}
                </span>
              </div>

              <div className="d-flex flex-wrap mb-3">
                <span className="text-muted me-2">{t('views.tasks.view.date')}:</span>
                <span>{formatDate(task.createdAt)}</span>
              </div>

              <div className="d-flex flex-wrap">
                <Link to={`/tasks/${task.id}/edit`} className="btn btn-primary me-1">
                  {t('views.tasks.view.edit')}
                </Link>
              </div>
            </div>
          </div>
        </>)}
    </QueryResult>
  );
}
