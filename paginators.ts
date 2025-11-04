import { Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { Subject } from 'rxjs';

@Injectable()
export class MyCustomPaginatorIntl implements MatPaginatorIntl {

    changes = new Subject<void>();
    itemsPerPageLabel: string = 'Registros por página';
    firstPageLabel: string = 'Primera página';
    lastPageLabel: string = 'Última página';
    nextPageLabel: string = 'Siguiente página';
    previousPageLabel: string = 'Página anterior';

    public getRangeLabel (page: number, pageSize: number, length: number): string {
        if (length === 0 || pageSize === 0) {
            return `0 de ${length}`;
        }
        const startIndex: number = page * pageSize + 1;
        const endIndex: number = (page + 1) * pageSize;
        const endIndexLimit = endIndex > length ? length : endIndex;

        return `${startIndex} - ${endIndexLimit} de ${length}`;
    }

}