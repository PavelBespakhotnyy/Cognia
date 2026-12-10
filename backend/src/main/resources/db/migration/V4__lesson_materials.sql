CREATE TABLE lesson_materials (
    id uuid PRIMARY KEY,
    lesson_id uuid NOT NULL,
    document_id uuid NOT NULL,
    type varchar(10) NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT lesson_materials_type_chk CHECK (type IN ('MATERIAL', 'HOMEWORK', 'EXAM')),
    CONSTRAINT lesson_materials_lesson_id_fk FOREIGN KEY (lesson_id) REFERENCES lessons (id)
        ON DELETE CASCADE ON UPDATE NO ACTION,
    CONSTRAINT lesson_materials_document_id_fk FOREIGN KEY (document_id) REFERENCES documents (id)
        ON DELETE CASCADE ON UPDATE NO ACTION
);

CREATE UNIQUE INDEX uq_lesson_materials_lesson_document ON lesson_materials (lesson_id, document_id);

COMMENT ON TABLE lesson_materials IS 'Attachments linking a lesson to one document. One document can be attached to a lesson only once.';
