import { ArgumentsHost, BadRequestException, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { ErrorResponseDTO } from '../dto/error-response.dto';
import { NoteNotFoundException } from '../exception/note-not-found.exception';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof NoteNotFoundException) {
      return this.handleNotFound(exception, response);
    }

    if (exception instanceof BadRequestException) {
      return this.handleValidation(exception, response);
    }
  }

  /**
   * Handles {@link NoteNotFoundException} exceptions.
   *
   * @param exception raised when a note is not found.
   * @param response HTTP response object.
   * @return HTTP 404 Not Found response with an {@link ErrorResponseDTO}
   *         containing the exception message.
   */
  private handleNotFound(exception: NoteNotFoundException, response: Response): void {
    const status = HttpStatus.NOT_FOUND;
    const body = new ErrorResponseDTO({ status: status, message: exception.message });

    response.status(status).json(body);
  }

  /**
   * Handles {@link BadRequestException} exceptions (validation failures).
   *
   * @param exception raised when DTO validation fails.
   * @param response HTTP response object.
   * @return HTTP 400 Bad Request response with an {@link ErrorResponseDTO}
   *         containing validation messages for each invalid field.
   */
  private handleValidation(exception: BadRequestException, response: Response): void {
    const status = HttpStatus.BAD_REQUEST;
    const exceptionResponse = exception.getResponse() as { message: string[] };
    const body = new ErrorResponseDTO({ status: status, message: 'Validation failed', validationErrors: exceptionResponse.message });

    response.status(status).json(body);
  }
}
