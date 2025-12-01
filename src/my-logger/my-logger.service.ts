import { ConsoleLogger, Injectable } from '@nestjs/common';
import * as fs from 'fs';
import { promises as fsPromises } from 'fs';
import * as path from 'path';

@Injectable()
export class MyLoggerService extends ConsoleLogger {
  private readonly logDir = path.join(__dirname, '..', '..', 'logs');
  private readonly logFile = path.join(this.logDir, 'myLogFile.log');

  async logToFile(entry: string) {
    const timestamp = Intl.DateTimeFormat('en-US', {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: 'America/Chicago',
    }).format(new Date());

    const formattedEntry = `${timestamp}\t${entry}\n`;

    try {
      await fsPromises.mkdir(this.logDir, { recursive: true });
      await fsPromises.appendFile(this.logFile, formattedEntry);
    } catch (err) {
      if (err instanceof Error) {
        console.error(`File logging error: ${err.message}`);
      }
    }
  }

  log(message: any, context?: string) {
    this.logToFile(`${context ?? ''}\t${message}`);
    super.log(message, context);
  }

  error(message: any, stack?: string, context?: string) {
    this.logToFile(`${context ?? ''}\t${message}\t${stack ?? ''}`);
    super.error(message, stack, context);
  }
}
