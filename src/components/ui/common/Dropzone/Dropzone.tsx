import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useFormContext, useController } from 'react-hook-form';

const Dropzone = ({ className, accept, multiple, name, max = 3 }: any) => {
  const { control } = useFormContext();
  const { field, fieldState } = useController({ name, control });

  const [files, setFiles] = useState<any[]>([])
  const [rejected, setRejected] = useState<any[]>([])

  const onDrop = useCallback(
    (acceptedFiles: any[], rejectedFiles: any[]) => {
      if (acceptedFiles?.length) {
        if (multiple) {
          if (files?.length < max) {
            setFiles((previousFiles: any) => [
              ...previousFiles,
              ...acceptedFiles.map((file: any) =>
                Object.assign(file, { preview: URL.createObjectURL(file) })
              )
            ])
          }
        } else {
          setFiles((previousFiles: any) => [
            ...acceptedFiles.map((file: any) =>
              Object.assign(file, { preview: URL.createObjectURL(file) })
            )
          ])
        }

        field.onChange(acceptedFiles);
      }

      if (rejectedFiles?.length) {
        setRejected((previousFiles: any) => [...previousFiles, ...rejectedFiles])
        field.onChange(rejectedFiles);
      }
    },
    [field]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: multiple ? multiple : false,
    accept: accept ? { ...accept } : undefined,
    maxFiles: max
  });

  const removeFile = (name: any) => {
    field.onChange([]);
    setFiles(files => files.filter(file => file.name !== name))
  }

  const removeAll = () => {
    setFiles([])
    setRejected([])
  }

  const removeRejected = (name: any) => {
    setRejected(files => files.filter(({ file }) => file.name !== name))
  }

  useEffect(() => {
    // Revoke the data uris to avoid memory leaks
    return () => files.forEach(file => URL.revokeObjectURL(file.preview))
  }, [files])

  return (
    <div>
      <div
        {...getRootProps({
          className: `flex justify-center items-center rounded-md border border-dashed border-input bg-background p-6 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className ? className : ""}`
        })}
      >
        <input className="input"  {...getInputProps()} />
        <div className='flex flex-col justify-center items-center gap-4'>
          <i className="ki-filled ki-cloud-add"></i>
          {isDragActive ? (
            <p>Drop the files here ...</p>
          ) : (
            <p>Drag & drop {multiple ? "" : "a"} file{multiple ? "s" : ""} here, or click to select</p>
          )}
        </div>
      </div>
      {files?.length ?
        <ul className='mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-10'>
          {/* <ul className='mt-6 grid grid-cols-1 gap-10'> */}
          {files.map(file => (
            <li key={file.name} className='relative h-32 rounded-md shadow-lg'>
              <img
                src={file.preview}
                alt={file.name}
                className='h-full w-full object-contain rounded-md'
              />
              <button
                type='button'
                className='w-7 h-7 border border-secondary-400 bg-secondary-400 rounded-full flex justify-center items-center absolute -top-3 -right-3 hover:bg-white transition-colors'
                onClick={() => removeFile(file.name)}
              >
                <i className="ki-duotone ki-cross"></i>
              </button>
              {/* <p className='mt-2 text-neutral-500 text-[12px] font-medium'>
                {file.name}
              </p> */}
            </li>
          ))}
        </ul> : null}
      {/* {field.value && (
        <ul>
          {field.value.map((file: any) => (
            <li key={file.name}>{file.name}</li>
          ))}
        </ul>
      )} */}
    </div>
  );
};

export default Dropzone;
