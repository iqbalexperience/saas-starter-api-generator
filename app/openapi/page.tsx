
import SwaggerUI from 'swagger-ui-react';

export default function ApiDocPage() {
    return (
        <div>
            <SwaggerUI url="/openapi.yaml" />
        </div>
    );
}