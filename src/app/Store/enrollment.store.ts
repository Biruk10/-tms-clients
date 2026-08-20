import { computed, inject } from '@angular/core';
import {
  signalStore,
  withComputed,
  withMethods,
  patchState,
  withState,
} from '@ngrx/signals';
import {
  withEntities,
  setAllEntities,
  updateEntity,
} from '@ngrx/signals/entities';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, concatMap, switchMap, tap, catchError, EMPTY } from 'rxjs';
import { Enrollment } from '../Models/enrollment.model';
import { EnrollmentService } from '../services/enrollment';
import { LiveSyncService } from '../services/live-sync';

export const EnrollmentStore = signalStore(
  { providedIn: 'root' },
  withState({ isLoading: false, error: null as string | null }),
  withEntities<Enrollment>(),
  withComputed((store) => ({
    pendingCount: computed(
      () => store.entities().filter((e) => e.status === 'Pending').length
    ),
  })),
  withMethods(
    (
      store,
      api = inject(EnrollmentService),
      sync = inject(LiveSyncService)
    ) => ({
      // Real-Time SignalR Events Accepatance
      listenForLiveUpdates: rxMethod<void>(
        pipe(
          tap(() => sync.connect()),
          switchMap(() => sync.events$),
          tap((event) => {
            patchState(
              store,
              updateEntity({ id: event.id, changes: { status: event.status } })
            );
          })
        )
      ),

      // Enrollments Installation From API 
      loadEnrollments: rxMethod<number | void>(
        pipe(
          tap(() => patchState(store, { isLoading: true, error: null })),
          concatMap((courseId) =>
            api.getAll(Number(courseId) || 1).pipe(
              tap((rows) =>
                patchState(store, setAllEntities(rows), { isLoading: false })
              ),
              catchError((err) => {
                patchState(store, {
                  isLoading: false,
                  error: err.message || 'Failed to load enrollments',
                });
                return EMPTY;
              })
            )
          )
        )
      ),

      // Enrollment Approval (Optimistic UI Update)
      approveEnrollment: rxMethod<string>(
        pipe(
          tap((id) => {
            patchState(
              store,
              updateEntity({ id, changes: { status: 'Approved' } })
            );
          }),
          concatMap((id) =>
            api.approve(id).pipe(
              catchError((err) => {
                patchState(
                  store,
                  updateEntity({ id, changes: { status: 'Pending' } })
                );
                patchState(store, {
                  error: 'Server rejected the approval. Check constraints.',
                });
                return EMPTY;
              })
            )
          )
        )
      ),
    })
  )
);