//part of foxtrot-293
import { Spinner, Alert, ListGroup, Badge } from 'react-bootstrap';
import useDocuments from '../hooks/useDocuments';

function fileType(fileName) {
    const parts= fileName.split('.');
    return parts.length > 1 ? parts.pop().toUpperCase() : '';
}

function DocumentSection() {
    const { documents, loading, error } = useDocuments();

    return (
        <section className="my-5">
      <h2>League Documents</h2>

      {loading && <Spinner animation="border" role="status" />}

      {!loading && error && <Alert variant="warning">{error}</Alert>}

      {!loading && !error && documents.length === 0 && (
        <p>No documents have been added yet.</p>
      )}

      {!loading && !error && documents.length > 0 && (
        <ListGroup>
          {documents.map((doc) => (
            <ListGroup.Item
              key={doc.id}
              className="d-flex justify-content-between align-items-center"
            >
                <a href={doc.file_url} download={doc.original_filename} target="_blank" rel="noreferrer">
                    {doc.name}
                </a>
              <Badge bg="secondary">{fileType(doc.original_filename)}</Badge>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </section>
  );
}

export default DocumentSection;
